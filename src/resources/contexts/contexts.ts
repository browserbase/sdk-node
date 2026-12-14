// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../resource';
import { isRequestOptions } from '../../core';
import * as Core from '../../core';
import * as CookiesAPI from './cookies';
import { ContextCookie, CookieListResponse, Cookies } from './cookies';

export class Contexts extends APIResource {
  cookies: CookiesAPI.Cookies = new CookiesAPI.Cookies(this._client);

  /**
   * Create a Context
   */
  create(body?: ContextCreateParams, options?: Core.RequestOptions): Core.APIPromise<ContextCreateResponse>;
  create(options?: Core.RequestOptions): Core.APIPromise<ContextCreateResponse>;
  create(
    body: ContextCreateParams | Core.RequestOptions = {},
    options?: Core.RequestOptions,
  ): Core.APIPromise<ContextCreateResponse> {
    if (isRequestOptions(body)) {
      return this.create({}, body);
    }
    return this._client.post('/v1/contexts', { body, ...options });
  }

  /**
   * Get a Context
   */
  retrieve(id: string, options?: Core.RequestOptions): Core.APIPromise<Context> {
    return this._client.get(`/v1/contexts/${id}`, options);
  }

  /**
   * Update a Context
   *
   * @deprecated
   */
  update(id: string, options?: Core.RequestOptions): Core.APIPromise<ContextUpdateResponse> {
    return this._client.put(`/v1/contexts/${id}`, options);
  }

  /**
   * Delete a Context
   */
  delete(id: string, options?: Core.RequestOptions): Core.APIPromise<void> {
    return this._client.delete(`/v1/contexts/${id}`, {
      ...options,
      headers: { Accept: '*/*', ...options?.headers },
    });
  }
}

export interface Context {
  id: string;

  createdAt: string;

  /**
   * The Project ID linked to the uploaded Context.
   */
  projectId: string;

  updatedAt: string;

  /**
   * Optional user-defined name for the Context. Leading and trailing whitespace is
   * trimmed before storage. Names are unique within the project among active
   * Contexts, compared case-insensitively.
   */
  name?: string;
}

export interface ContextCreateResponse {
  id: string;

  /**
   * The cipher algorithm used to encrypt the user-data-directory. AES-256-CBC is
   * currently the only supported algorithm.
   */
  cipherAlgorithm: string;

  /**
   * The initialization vector size used to encrypt the user-data-directory.
   * [Read more about how to use it](/features/contexts).
   */
  initializationVectorSize: number;

  /**
   * The public key to encrypt the user-data-directory.
   */
  publicKey: string;

  /**
   * @deprecated Deprecated. Browserbase no longer supports context uploads via the
   * API; this field always contains a non-functional sentinel URL and remains only
   * for backwards compatibility.
   */
  uploadUrl: string;
}

export interface ContextUpdateResponse {
  id: string;

  /**
   * The cipher algorithm used to encrypt the user-data-directory. AES-256-CBC is
   * currently the only supported algorithm.
   */
  cipherAlgorithm: string;

  /**
   * The initialization vector size used to encrypt the user-data-directory.
   * [Read more about how to use it](/features/contexts).
   */
  initializationVectorSize: number;

  /**
   * The public key to encrypt the user-data-directory.
   */
  publicKey: string;

  /**
   * @deprecated Deprecated. Browserbase no longer supports context uploads via the
   * API; this field always contains a non-functional sentinel URL and remains only
   * for backwards compatibility.
   */
  uploadUrl: string;
}

export interface ContextCreateParams {
  /**
   * Optional user-defined name for the Context. Leading and trailing whitespace is
   * trimmed before storage. Names are unique within the project among active
   * Contexts, compared case-insensitively.
   */
  name?: string;

  /**
   * The Project ID. Can be found in
   * [Settings](https://www.browserbase.com/settings). Optional - if not provided,
   * the project will be inferred from the API key.
   */
  projectId?: string;
}

Contexts.Cookies = Cookies;

export declare namespace Contexts {
  export {
    type Context as Context,
    type ContextCreateResponse as ContextCreateResponse,
    type ContextUpdateResponse as ContextUpdateResponse,
    type ContextCreateParams as ContextCreateParams,
  };

  export {
    Cookies as Cookies,
    type ContextCookie as ContextCookie,
    type CookieListResponse as CookieListResponse,
  };
}
