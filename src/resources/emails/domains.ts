// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../resource';
import { isRequestOptions } from '../../core';
import * as Core from '../../core';

export class Domains extends APIResource {
  create(body: DomainCreateParams, options?: Core.RequestOptions): Core.APIPromise<EmailDomain> {
    return this._client.post('/v1/emails/domains', { body, ...options });
  }

  retrieve(id: string, options?: Core.RequestOptions): Core.APIPromise<EmailDomain> {
    return this._client.get(`/v1/emails/domains/${id}`, options);
  }

  list(query?: DomainListParams, options?: Core.RequestOptions): Core.APIPromise<DomainListResponse>;
  list(options?: Core.RequestOptions): Core.APIPromise<DomainListResponse>;
  list(
    query: DomainListParams | Core.RequestOptions = {},
    options?: Core.RequestOptions,
  ): Core.APIPromise<DomainListResponse> {
    if (isRequestOptions(query)) {
      return this.list({}, query);
    }
    return this._client.get('/v1/emails/domains', { query, ...options });
  }

  delete(id: string, options?: Core.RequestOptions): Core.APIPromise<void> {
    return this._client.delete(`/v1/emails/domains/${id}`, {
      ...options,
      headers: { Accept: '*/*', ...options?.headers },
    });
  }

  verify(id: string, options?: Core.RequestOptions): Core.APIPromise<EmailDomain> {
    return this._client.post(`/v1/emails/domains/${id}/verify`, options);
  }
}

/**
 * A domain on which the project receives email. Inboxes can use it once it is
 * verified.
 */
export interface EmailDomain {
  /**
   * Unique identifier for the domain.
   */
  id: string;

  createdAt: string;

  /**
   * The records to add. Empty unless status is `pending`.
   */
  dnsRecords: Array<EmailDomain.DNSRecord>;

  /**
   * The domain name, lowercase. Punycode when internationalized.
   */
  domain: string;

  /**
   * When the unverified claim on the domain lapses. null unless `pending`. After
   * this time, another project can connect the domain.
   */
  expiresAt: string | null;

  /**
   * The project the domain belongs to.
   */
  projectId: string;

  status: 'pending' | 'verified' | 'failed';

  updatedAt: string;

  /**
   * When the domain was verified. null unless `verified`.
   */
  verifiedAt: string | null;
}

export namespace EmailDomain {
  /**
   * A DNS record to add at your DNS provider.
   */
  export interface DNSRecord {
    /**
     * Host name of the record, relative to the registrable domain. For
     * `agents.example.com`, the MX record name is `agents`.
     */
    name: string;

    /**
     * MX preference. null for a TXT record.
     */
    priority: number | null;

    /**
     * `dkim` proves that you control the domain. `receiving_mx` sends the domain's
     * email to Browserbase.
     */
    purpose: 'dkim' | 'receiving_mx';

    status: 'pending' | 'verified' | 'failed';

    type: 'MX' | 'TXT';

    value: string;
  }
}

/**
 * A domain in a list. It has no DNS records. Its status shows the last check. To
 * get a current status, read the domain or verify it.
 */
export interface ListedEmailDomain {
  /**
   * Unique identifier for the domain.
   */
  id: string;

  createdAt: string;

  /**
   * The domain name, lowercase. Punycode when internationalized.
   */
  domain: string;

  /**
   * When the unverified claim on the domain lapses. null unless `pending`. After
   * this time, another project can connect the domain.
   */
  expiresAt: string | null;

  /**
   * The project the domain belongs to.
   */
  projectId: string;

  status: 'pending' | 'verified' | 'failed';

  updatedAt: string;

  /**
   * When the domain was verified. null unless `verified`.
   */
  verifiedAt: string | null;
}

export interface DomainListResponse {
  /**
   * The page of domains, newest first.
   */
  data: Array<ListedEmailDomain>;

  limit: number;

  /**
   * Cursor for the next page. null when there are no more.
   */
  nextCursor: string | null;
}

export interface DomainCreateParams {
  /**
   * The domain to connect, such as `agents.example.com`. A domain or subdomain you
   * own works; a public suffix on its own, such as `com` or `co.uk`, does not.
   */
  domain: string;
}

export interface DomainListParams {
  /**
   * Cursor from a previous response's `nextCursor`. Omit for the first page.
   */
  cursor?: string;

  /**
   * Maximum number of results to return.
   */
  limit?: number;
}

export declare namespace Domains {
  export {
    type EmailDomain as EmailDomain,
    type ListedEmailDomain as ListedEmailDomain,
    type DomainListResponse as DomainListResponse,
    type DomainCreateParams as DomainCreateParams,
    type DomainListParams as DomainListParams,
  };
}
