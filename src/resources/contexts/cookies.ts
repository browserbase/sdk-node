// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../resource';
import * as Core from '../../core';

export class Cookies extends APIResource {
  /**
   * Lists the cookies a Context's last persisted session saved, without their
   * values. Returns 404 when the Context has no saved cookie details yet.
   */
  list(id: string, options?: Core.RequestOptions): Core.APIPromise<CookieListResponse> {
    return this._client.get(`/v1/contexts/${id}/cookies`, options);
  }
}

/**
 * A cookie saved in a Context. Cookie values are not returned.
 */
export interface ContextCookie {
  /**
   * The cookie's domain. A leading dot means the cookie is sent to subdomains too.
   */
  domain: string;

  /**
   * When the cookie expires, in Unix seconds. -1 for session cookies.
   */
  expires: number;

  httpOnly: boolean;

  name: string;

  path: string;

  sameSite: 'Strict' | 'Lax' | 'None';

  secure: boolean;

  /**
   * For partitioned (CHIPS) cookies, the top-level site the cookie was set under.
   */
  partitionKey?: string;
}

export interface CookieListResponse {
  cookies: Array<ContextCookie>;

  /**
   * When the Context's cookies were last saved.
   */
  savedAt: string;
}

export declare namespace Cookies {
  export { type ContextCookie as ContextCookie, type CookieListResponse as CookieListResponse };
}
