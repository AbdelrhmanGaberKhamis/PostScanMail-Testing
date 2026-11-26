import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

/**
 * Resolves the target environment (ENV=beta|stage|prestage, default beta).
 * Re-uses the repo's existing environments/<env>.json (portals, users) so there is one
 * source of truth for URLs and accounts. Secrets can be overridden from the repo .env.
 */
const REPO_ROOT = path.resolve(__dirname, '..', '..');
dotenv.config({ path: path.join(REPO_ROOT, '.env'), quiet: true });

export type EnvName = 'beta' | 'stage' | 'prestage';
export type AppName = 'mailbox' | 'operator' | 'manager';

interface EnvUser {
  app: AppName;
  email?: string;
  username?: string;
  password?: string;
  role?: string;
}

interface EnvFile {
  apiBase?: string;
  portals: Record<AppName, string>;
  defaults: { password: string; timezone: string };
  users: Record<string, EnvUser>;
}

const API_DEFAULTS: Record<EnvName, string> = {
  beta: 'https://ml-api-beta.maillabs.com/api/v2',
  stage: 'https://ml-api-stage.maillabs.com/api/v2',
  prestage: 'https://ml-api-prestage.maillabs.com/api/v2',
};

export const ENV_NAME = (process.env.ENV || 'beta') as EnvName;
if (!(ENV_NAME in API_DEFAULTS)) throw new Error(`Unknown ENV "${ENV_NAME}" (use beta | stage | prestage)`);

const raw: EnvFile = JSON.parse(
  fs.readFileSync(path.join(REPO_ROOT, 'environments', `${ENV_NAME}.json`), 'utf8'),
);

const origin = (u: string) => new URL(u).origin;

export const env = {
  name: ENV_NAME,
  apiBase: raw.apiBase || API_DEFAULTS[ENV_NAME],
  brandId: Number(process.env.PSM_BRAND_ID || 6),
  timezone: raw.defaults.timezone,
  urls: {
    mailbox: origin(raw.portals.mailbox),
    operator: origin(raw.portals.operator),
    manager: origin(raw.portals.manager),
  } as Record<AppName, string>,

  /** Account from environments/<env>.json by handle. Password: PSM_PW_<HANDLE> in .env, then the file, then the default. */
  user(handle: string): Required<Pick<EnvUser, 'app' | 'password'>> & { login: string } {
    const u = raw.users[handle];
    if (!u) throw new Error(`User handle "${handle}" not found in environments/${ENV_NAME}.json`);
    const login = u.email || u.username;
    if (!login) throw new Error(`User "${handle}" has no email/username`);
    const password = process.env[`PSM_PW_${handle.toUpperCase()}`] || u.password || raw.defaults.password;
    return { app: u.app, login, password };
  },
};

export const AUTH_DIR = path.resolve(__dirname, '..', '.auth', ENV_NAME);
