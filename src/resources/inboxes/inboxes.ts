// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../resource';
import { isRequestOptions } from '../../core';
import * as Core from '../../core';
import * as DomainsAPI from './domains';
import {
  DomainCreateParams,
  DomainListParams,
  DomainListResponse,
  Domains,
  EmailDomain,
  ListedEmailDomain,
} from './domains';
import * as MessagesAPI from './messages';
import { InboxMessage, MessageListParams, MessageListResponse, Messages } from './messages';

export class Inboxes extends APIResource {
  messages: MessagesAPI.Messages = new MessagesAPI.Messages(this._client);
  domains: DomainsAPI.Domains = new DomainsAPI.Domains(this._client);

  create(body: InboxCreateParams, options?: Core.RequestOptions): Core.APIPromise<Inbox> {
    return this._client.post('/v1/inboxes', { body, ...options });
  }

  retrieve(id: string, options?: Core.RequestOptions): Core.APIPromise<Inbox> {
    return this._client.get(`/v1/inboxes/${id}`, options);
  }

  update(id: string, body: InboxUpdateParams, options?: Core.RequestOptions): Core.APIPromise<Inbox> {
    return this._client.patch(`/v1/inboxes/${id}`, { body, ...options });
  }

  list(query?: InboxListParams, options?: Core.RequestOptions): Core.APIPromise<InboxListResponse>;
  list(options?: Core.RequestOptions): Core.APIPromise<InboxListResponse>;
  list(
    query: InboxListParams | Core.RequestOptions = {},
    options?: Core.RequestOptions,
  ): Core.APIPromise<InboxListResponse> {
    if (isRequestOptions(query)) {
      return this.list({}, query);
    }
    return this._client.get('/v1/inboxes', { query, ...options });
  }

  delete(id: string, options?: Core.RequestOptions): Core.APIPromise<void> {
    return this._client.delete(`/v1/inboxes/${id}`, {
      ...options,
      headers: { Accept: '*/*', ...options?.headers },
    });
  }
}

/**
 * A receive-only email address on one of the project's verified domains.
 */
export interface Inbox {
  /**
   * Unique identifier for the inbox.
   */
  id: string;

  /**
   * The inbox's email address, lowercase.
   */
  address: string;

  createdAt: string;

  /**
   * The verified domain the address is on.
   */
  domain: string;

  /**
   * Display name for the inbox.
   */
  name: string | null;

  /**
   * The project the inbox belongs to.
   */
  projectId: string;

  updatedAt: string;
}

export interface InboxListResponse {
  /**
   * The page of inboxes, newest first.
   */
  data: Array<Inbox>;

  limit: number;

  /**
   * Cursor for the next page. null when there are no more.
   */
  nextCursor: string | null;
}

export interface InboxCreateParams {
  /**
   * Email address for the inbox. It must be on one of the project's verified
   * domains. Stored lowercase.
   */
  address: string;

  /**
   * Display name for the inbox.
   */
  name?: string;
}

export interface InboxUpdateParams {
  /**
   * Display name for the inbox.
   */
  name: string | null;
}

export interface InboxListParams {
  /**
   * Cursor from a previous response's `nextCursor`. Omit for the first page.
   */
  cursor?: string;

  /**
   * Maximum number of results to return.
   */
  limit?: number;
}

Inboxes.Messages = Messages;
Inboxes.Domains = Domains;

export declare namespace Inboxes {
  export {
    type Inbox as Inbox,
    type InboxListResponse as InboxListResponse,
    type InboxCreateParams as InboxCreateParams,
    type InboxUpdateParams as InboxUpdateParams,
    type InboxListParams as InboxListParams,
  };

  export {
    Messages as Messages,
    type InboxMessage as InboxMessage,
    type MessageListResponse as MessageListResponse,
    type MessageListParams as MessageListParams,
  };

  export {
    Domains as Domains,
    type EmailDomain as EmailDomain,
    type ListedEmailDomain as ListedEmailDomain,
    type DomainListResponse as DomainListResponse,
    type DomainCreateParams as DomainCreateParams,
    type DomainListParams as DomainListParams,
  };
}
