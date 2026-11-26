import { test, expect } from '@fixtures/test';
import { OperatorApi } from '@api/OperatorApi';
import { UserApi } from '@api/UserApi';
import { ManagerApi } from '@api/ManagerApi';
import { AuthApi } from '@api/AuthApi';

test.describe('API smoke', { tag: ['@smoke', '@api'] }, () => {
  test('SMOKE-API-01 [Operator][API] check that the system should return the signed-in operator profile', async ({ operatorApi }) => {
    const res = await operatorApi.me();
    expect(res.status, JSON.stringify(res.body).slice(0, 300)).toBe(200);
  });

  test('SMOKE-API-02 [Mailbox][API] check that the system should return the signed-in user profile', async ({ userApi }) => {
    const res = await userApi.me();
    expect(res.status, JSON.stringify(res.body).slice(0, 300)).toBe(200);
  });

  test('SMOKE-API-03 [Manager][API] check that the system should return the signed-in admin profile', async ({ managerApi }) => {
    const res = await managerApi.me();
    expect(res.status, JSON.stringify(res.body).slice(0, 300)).toBe(200);
  });

  test('SMOKE-API-04 [Operator][API] check that the system should reject a request without a token with 401', {
    tag: ['@authentication', '@negative'],
  }, async ({ request }) => {
    for (const api of [new OperatorApi(request), new UserApi(request), new ManagerApi(request)]) {
      const res = await api.me();
      expect(res.status, `${api.constructor.name}.me() without token`).toBe(401);
    }
  });

  test('SMOKE-API-05 [Operator][API] check that the system should reject a wrong operator password', {
    tag: ['@authentication', '@negative'],
  }, async ({ request }) => {
    const { path, body } = AuthApi.endpoint('operator', 'anaheim-admin@softxpertdev.com', 'wrong-password-qa');
    const res = await new AuthApi(request).post(path, body);
    expect(res.status).not.toBe(200);
    expect(res.body?.data?.token ?? (typeof res.body?.data === 'string' ? res.body.data : undefined)).toBeUndefined();
  });
});
