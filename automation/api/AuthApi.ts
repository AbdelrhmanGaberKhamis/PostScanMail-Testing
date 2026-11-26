import { APIRequestContext } from '@playwright/test';
import { ApiClient } from '@core/ApiClient';
import { AppName, env } from '@config/env';

/** Sign-in endpoints of the three portals. Returns the bearer token (never logged). */
export class AuthApi extends ApiClient {
  constructor(request: APIRequestContext) {
    super(request);
  }

  async login(app: AppName, login: string, password: string): Promise<string> {
    const { path, body } = AuthApi.endpoint(app, login, password);
    this.clientName = app === 'mailbox' ? 'web-app' : app;
    const res = await this.post(path, body);
    const data = res.body?.data;
    const token: string | undefined = typeof data === 'string' ? data : data?.token;
    if (!token) {
      throw new Error(`${app} login failed for ${login}: HTTP ${res.status} ${JSON.stringify(res.body).slice(0, 200)}`);
    }
    return token;
  }

  static endpoint(app: AppName, login: string, password: string) {
    switch (app) {
      case 'mailbox':
        return { path: '/users/actions/auth', body: { username: login, password, rememberMe: true, brand_id: env.brandId, recaptcha_token: null } };
      case 'operator':
        return { path: '/operators/actions/auth', body: { email: login, password, rememberMe: true } };
      case 'manager':
        return { path: '/admins/actions/auth', body: { username: login, password } };
    }
  }
}
