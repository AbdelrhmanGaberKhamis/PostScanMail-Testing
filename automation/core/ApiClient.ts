import { APIRequestContext, APIResponse } from '@playwright/test';
import { env } from '@config/env';

export interface ApiResult<T = any> {
  status: number;
  ok: boolean;
  body: T;
  /** errors[].uuid from PSM error bodies — goes into bug reports */
  errorUuids: string[];
  /** method + path (no host, no token) — for bug reports / assertion messages */
  request: string;
  raw: APIResponse;
}

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type Query = Record<string, string | number | boolean | undefined | (string | number)[]>;

/** Client name the PSM web apps send in X-Client-Name (beta answers 404 "Route not found" to some routes without it). */
export type ClientName = 'operator' | 'web-app' | 'manager';

/**
 * Thin wrapper over Playwright's APIRequestContext for the PSM REST API (v2).
 * Behaves like the web apps: X-Client-* headers + `_=<ms>` cache-buster on every call.
 * Never logs tokens.
 */
export class ApiClient {
  protected clientName: ClientName = 'operator';

  constructor(
    protected readonly request: APIRequestContext,
    protected token?: string,
    protected readonly baseUrl: string = env.apiBase,
  ) {}

  withToken(token: string | undefined): this {
    this.token = token;
    return this;
  }

  protected headers(json = true): Record<string, string> {
    return {
      Accept: 'application/json',
      ...(json ? { 'Content-Type': 'application/json' } : {}),
      'X-Client-Name': this.clientName,
      'X-Client-Type': 'web',
      'X-Client-Version': 'v2.0',
      ...(this.token ? { Authorization: `Bearer ${this.token}` } : {}),
    };
  }

  /** Builds `path?query&_=<ms>`; arrays become key[]=a&key[]=b like the apps send them. */
  protected url(path: string, query: Query = {}): string {
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(query)) {
      if (v === undefined) continue;
      if (Array.isArray(v)) v.forEach((x) => qs.append(`${k}[]`, String(x)));
      else qs.append(k, String(v));
    }
    qs.append('_', String(Date.now()));
    return `${this.baseUrl}${path}${path.includes('?') ? '&' : '?'}${qs.toString()}`;
  }

  async send<T = any>(method: Method, path: string, opts: { data?: unknown; query?: Query; multipart?: FormData } = {}): Promise<ApiResult<T>> {
    const raw = await this.request.fetch(this.url(path, opts.query), {
      method,
      headers: this.headers(!opts.multipart),
      ...(opts.multipart ? { multipart: opts.multipart } : opts.data !== undefined ? { data: opts.data } : {}),
    });
    let body: any = null;
    try {
      body = await raw.json();
    } catch {
      body = await raw.text().catch(() => null);
    }
    const errorUuids = Array.isArray(body?.errors) ? body.errors.map((e: any) => e?.uuid).filter(Boolean) : [];
    return { status: raw.status(), ok: raw.ok(), body, errorUuids, request: `${method} ${path}`, raw };
  }

  get<T = any>(path: string, query?: Query) { return this.send<T>('GET', path, { query }); }
  post<T = any>(path: string, data?: unknown) { return this.send<T>('POST', path, { data }); }
  put<T = any>(path: string, data?: unknown) { return this.send<T>('PUT', path, { data }); }
  delete<T = any>(path: string) { return this.send<T>('DELETE', path); }
}

/** Short failure message for expect(): request, status, error uuids, body excerpt. */
export function describe(res: ApiResult): string {
  return `${res.request} → ${res.status} uuids=[${res.errorUuids.join(',')}] ${JSON.stringify(res.body).slice(0, 300)}`;
}

/** Laravel paginator → rows. */
export function rows<T = any>(res: ApiResult): T[] {
  const d = res.body?.data;
  return (Array.isArray(d) ? d : d?.data) ?? [];
}
