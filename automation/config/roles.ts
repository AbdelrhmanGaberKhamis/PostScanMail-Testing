import path from 'path';
import { AUTH_DIR, AppName } from './env';

/**
 * Roles the suites sign in as. Each role = one account handle in environments/<env>.json.
 * Add a role here (e.g. operatorRole, accountOwner, subUser) and the setup project signs it in.
 */
export interface Role {
  name: string;
  app: AppName;
  /** handle in environments/<env>.json → users */
  handle: string;
  /** first screen after sign-in (Manager's "/" does not redirect from an injected session) */
  home: string;
}

export const ROLES = {
  operatorAdmin: { name: 'operatorAdmin', app: 'operator', handle: 'operator_admin', home: '/mail/requests/all' },
  mailboxUser: { name: 'mailboxUser', app: 'mailbox', handle: 'mailbox_user', home: '/mail/inbox' },
  managerSuperAdmin: { name: 'managerSuperAdmin', app: 'manager', handle: 'manager_super_admin', home: '/dashboard/stores-list' },
} as const satisfies Record<string, Role>;

export type RoleName = keyof typeof ROLES;

export const storageStatePath = (role: RoleName) => path.join(AUTH_DIR, `${role}.json`);
export const tokenPath = (role: RoleName) => path.join(AUTH_DIR, `${role}.token`);
