import portalDataJson from '../data/portalData.json';
import { loadCustomerAccounts } from './customerRecords';

export type UserRole = 'admin' | 'customer';

export interface AuthUserRecord {
  username: string;
  password: string;
  role: UserRole;
}

export interface AuthSessionUser {
  username: string;
  role: UserRole;
}

export const ADMIN_USERS: AuthUserRecord[] = [
  {
    username: 'vikram_09',
    password: 'ntrfans003',
    role: 'admin',
  },
  {
    username: 'kiran_13',
    password: 'kiran@13',
    role: 'admin',
  },
  {
    username: 'raju',
    password: 'raju@18',
    role: 'admin',
  },
];

export const AUTH_USERS: AuthUserRecord[] = [
  ...ADMIN_USERS,
  ...(portalDataJson.customers as AuthUserRecord[]),
];

export function authenticateUser(
  username: string,
  password: string
): AuthSessionUser | null {
  const normalizedUsername = username.trim();
  const dynamicCustomers: AuthUserRecord[] = loadCustomerAccounts();
  const allAccounts: AuthUserRecord[] = [...ADMIN_USERS, ...dynamicCustomers];

  const matched = allAccounts.find(
    (account) => account.username === normalizedUsername && account.password === password
  );

  if (!matched) {
    return null;
  }

  return {
    username: matched.username,
    role: matched.role,
  };
}
