import portalDataJson from '../data/portalData.json';

export type EngagementStatus =
  | 'Onboarding'
  | 'Active Outreach'
  | 'Distributor Shortlisting'
  | 'Negotiation'
  | 'Completed';

export interface CustomerAccount {
  username: string;
  password: string;
  role: 'customer';
}

export interface CustomerRecord {
  id: string;
  customerUsername: string;
  companyName: string;
  program: string;
  sector: string;
  targetRegion: string;
  status: EngagementStatus;
  nextMilestone: string;
  summaryNotes: string;
  updatedAt: string;
  updatedBy: string;
}

export interface PortalDataPayload {
  customers: CustomerAccount[];
  records: CustomerRecord[];
}

export type NewCustomerRecordInput = Omit<CustomerRecord, 'id' | 'updatedAt'>;

const PORTAL_STORAGE_KEY = 'bridgyx_portal_data_v2';
const REPO_SNAPSHOT_KEY = 'bridgyx_portal_repo_snapshot_v2';

export const PROGRAM_OPTIONS = [
  'Market Access Program',
  'Growth Partner Program',
  'MICE Trade Mission',
] as const;

export const STATUS_OPTIONS: EngagementStatus[] = [
  'Onboarding',
  'Active Outreach',
  'Distributor Shortlisting',
  'Negotiation',
  'Completed',
];

export const DEFAULT_PORTAL_DATA: PortalDataPayload = {
  customers: portalDataJson.customers as CustomerAccount[],
  records: portalDataJson.records as CustomerRecord[],
};

export const DEFAULT_CUSTOMER_RECORDS: CustomerRecord[] = DEFAULT_PORTAL_DATA.records;

export function loadPortalData(): PortalDataPayload {
  if (typeof window === 'undefined') {
    return DEFAULT_PORTAL_DATA;
  }

  try {
    const currentRepoSnapshot = JSON.stringify(DEFAULT_PORTAL_DATA);
    const savedSnapshot = window.localStorage.getItem(REPO_SNAPSHOT_KEY);

    // If a newly merged PR updated portalData.json on deploy, refresh local cache
    if (savedSnapshot !== currentRepoSnapshot) {
      window.localStorage.setItem(REPO_SNAPSHOT_KEY, currentRepoSnapshot);
      window.localStorage.removeItem(PORTAL_STORAGE_KEY);
      return DEFAULT_PORTAL_DATA;
    }

    const raw = window.localStorage.getItem(PORTAL_STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PORTAL_DATA;
    }
    const parsed = JSON.parse(raw) as Partial<PortalDataPayload>;
    if (!Array.isArray(parsed.customers) || !Array.isArray(parsed.records)) {
      return DEFAULT_PORTAL_DATA;
    }
    return {
      customers: parsed.customers,
      records: parsed.records,
    };
  } catch {
    return DEFAULT_PORTAL_DATA;
  }
}

export function savePortalData(data: PortalDataPayload): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(REPO_SNAPSHOT_KEY, JSON.stringify(DEFAULT_PORTAL_DATA));
    window.localStorage.setItem(PORTAL_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function resetPortalDataToRepoDefaults(): PortalDataPayload {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(PORTAL_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return DEFAULT_PORTAL_DATA;
}

export function loadCustomerAccounts(): CustomerAccount[] {
  return loadPortalData().customers;
}

export function getCustomerAccounts(): string[] {
  return loadCustomerAccounts().map((c) => c.username);
}

export function loadCustomerRecords(): CustomerRecord[] {
  return loadPortalData().records;
}

export function createCustomerRecord(input: NewCustomerRecordInput): CustomerRecord {
  const randomSuffix = Math.random().toString(36).slice(2, 7);
  return {
    ...input,
    id: `rec-${Date.now()}-${randomSuffix}`,
    updatedAt: new Date().toISOString(),
  };
}
