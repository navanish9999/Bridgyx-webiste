import fs from 'node:fs';
import path from 'node:path';

interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => {
    json: (payload: Record<string, unknown>) => void;
  };
}

interface CustomerPayload {
  username: string;
  password: string;
  role: 'customer';
}

interface RecordPayload {
  id: string;
  customerUsername: string;
  companyName: string;
  program: string;
  sector: string;
  targetRegion: string;
  status: string;
  nextMilestone: string;
  summaryNotes: string;
  updatedAt: string;
  updatedBy: string;
}

interface PublishRequestBody {
  adminUsername?: string;
  summary?: string;
  customers?: CustomerPayload[];
  records?: RecordPayload[];
}

const FALLBACK_ADMINS = ['vikram_09', 'kiran_13', 'raju'];

function getAuthorizedAdmins(): Set<string> {
  const admins = new Set<string>(FALLBACK_ADMINS);
  try {
    const authFile = path.join(process.cwd(), 'src', 'utils', 'authUsers.ts');
    if (fs.existsSync(authFile)) {
      const content = fs.readFileSync(authFile, 'utf8');
      const adminBlockMatch = content.match(/export const ADMIN_USERS[\s\S]*?=\s*\[([\s\S]*?)\];/);
      if (adminBlockMatch) {
        const usernameMatches = adminBlockMatch[1].matchAll(/username:\s*['"]([^'"]+)['"]/g);
        const parsedAdmins = Array.from(usernameMatches, (m) => m[1].trim()).filter(Boolean);
        if (parsedAdmins.length > 0) {
          return new Set(parsedAdmins);
        }
      }
    }
  } catch {
    // Fall back to static list in serverless environments where source files aren't bundled
  }
  return admins;
}

async function githubRequest<T>(
  url: string,
  token: string,
  init: RequestInit = {}
): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`GitHub API ${response.status}: ${errorText}`);
  }

  return (await response.json()) as T;
}

function parseBody(rawBody: unknown): PublishRequestBody {
  if (typeof rawBody === 'string') {
    return JSON.parse(rawBody) as PublishRequestBody;
  }
  if (rawBody && typeof rawBody === 'object') {
    return rawBody as PublishRequestBody;
  }
  return {};
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed. Use POST.' });
    return;
  }

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    res.status(503).json({
      error:
        'GITHUB_TOKEN is not configured in Vercel Environment Variables. Add a fine-grained GitHub token with Contents and Pull Requests read/write access.',
    });
    return;
  }

  let payload: PublishRequestBody;
  try {
    payload = parseBody(req.body);
  } catch {
    res.status(400).json({ error: 'Invalid JSON request body.' });
    return;
  }

  const adminUsername = (payload.adminUsername || '').trim();
  const validAdmins = getAuthorizedAdmins();
  if (!validAdmins.has(adminUsername)) {
    res.status(403).json({ error: 'Only authorized administrators can raise a portal PR.' });
    return;
  }

  if (!Array.isArray(payload.customers) || !Array.isArray(payload.records)) {
    res.status(400).json({ error: 'Both customers and records arrays are required.' });
    return;
  }

  const owner = process.env.GITHUB_REPO_OWNER || 'navanish9999';
  const repo = process.env.GITHUB_REPO_NAME || 'Bridgyx-webiste';
  const baseBranch = process.env.GITHUB_BASE_BRANCH || 'main';
  const filePath = 'src/data/portalData.json';
  const baseApi = `https://api.github.com/repos/${owner}/${repo}`;

  try {
    const refData = await githubRequest<{ object: { sha: string } }>(
      `${baseApi}/git/ref/heads/${baseBranch}`,
      token
    );
    const baseSha = refData.object.sha;

    let existingFileSha: string | undefined;
    const fileRes = await fetch(
      `${baseApi}/contents/${filePath}?ref=${encodeURIComponent(baseBranch)}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github+json',
          'X-GitHub-Api-Version': '2022-11-28',
        },
      }
    );
    if (fileRes.ok) {
      const fileJson = (await fileRes.json()) as { sha?: string };
      existingFileSha = fileJson.sha;
    }

    const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    const branchName = `portal-update-${stamp}`;

    await githubRequest(`${baseApi}/git/refs`, token, {
      method: 'POST',
      body: JSON.stringify({
        ref: `refs/heads/${branchName}`,
        sha: baseSha,
      }),
    });

    const formattedJson = `${JSON.stringify(
      {
        customers: payload.customers,
        records: payload.records,
      },
      null,
      2
    )}\n`;

    const summaryText =
      (payload.summary || '').trim() ||
      `Update portal customer data (${payload.customers.length} customers, ${payload.records.length} records)`;

    await githubRequest(`${baseApi}/contents/${filePath}`, token, {
      method: 'PUT',
      body: JSON.stringify({
        message: `${summaryText} [by ${adminUsername}]`,
        content: Buffer.from(formattedJson, 'utf8').toString('base64'),
        branch: branchName,
        ...(existingFileSha ? { sha: existingFileSha } : {}),
      }),
    });

    const pr = await githubRequest<{ html_url: string; number: number }>(
      `${baseApi}/pulls`,
      token,
      {
        method: 'POST',
        body: JSON.stringify({
          title: summaryText,
          head: branchName,
          base: baseBranch,
          body: `Automated customer portal update triggered by \`${adminUsername}\`.\n\n- Customers configured: **${payload.customers.length}**\n- Total records: **${payload.records.length}**\n\nReview and merge to deploy updates to production.`,
        }),
      }
    );

    res.status(200).json({
      prUrl: pr.html_url,
      prNumber: pr.number,
      branchName,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to create Pull Request.';
    res.status(500).json({ error: message });
  }
}
