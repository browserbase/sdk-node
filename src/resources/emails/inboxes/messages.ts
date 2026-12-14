// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../resource';
import { isRequestOptions } from '../../../core';
import * as Core from '../../../core';

export class Messages extends APIResource {
  list(
    id: string,
    query?: MessageListParams,
    options?: Core.RequestOptions,
  ): Core.APIPromise<MessageListResponse>;
  list(id: string, options?: Core.RequestOptions): Core.APIPromise<MessageListResponse>;
  list(
    id: string,
    query: MessageListParams | Core.RequestOptions = {},
    options?: Core.RequestOptions,
  ): Core.APIPromise<MessageListResponse> {
    if (isRequestOptions(query)) {
      return this.list(id, {}, query);
    }
    return this._client.get(`/v1/emails/inboxes/${id}/messages`, { query, ...options });
  }
}

/**
 * An email the inbox received in the last 24 hours.
 */
export interface InboxMessage {
  /**
   * The received email's ID. Each delivery to an inbox has its own ID.
   */
  id: string;

  /**
   * true when the HTML, and maybe the text, was too large to store.
   */
  bodyOmitted: boolean;

  /**
   * The verification code found in the email. null when there is none.
   */
  code: string | null;

  /**
   * The sender as the email gives it, such as "Stripe <noreply@stripe.com>".
   */
  from: string;

  /**
   * The HTML body. null when there is none or it was omitted.
   */
  html: string | null;

  receivedAt: string;

  /**
   * When the inbox stored the email. To poll, save the newest storedAt from the
   * first page, page until `nextCursor` is null, then pass that storedAt as the next
   * storedAfter.
   */
  storedAt: string;

  subject: string;

  /**
   * The plain-text body. null when there is none or it was omitted.
   */
  text: string | null;

  /**
   * The inbox address this delivery went to. Always exactly one item.
   */
  to: Array<string>;
}

export interface MessageListResponse {
  /**
   * The page of messages, newest stored first. A page can hold fewer than `limit`
   * messages, or none, while `nextCursor` is set, so page until `nextCursor` is
   * null. To poll, save the newest storedAt from the first page and pass it as
   * storedAfter once paging is done.
   */
  data: Array<InboxMessage>;

  limit: number;

  /**
   * Cursor for the next page. null when there are no more.
   */
  nextCursor: string | null;
}

export interface MessageListParams {
  /**
   * Cursor from a previous response's `nextCursor`. Pass the same storedAfter with
   * it.
   */
  cursor?: string;

  /**
   * Maximum number of results to return.
   */
  limit?: number;

  /**
   * Return only messages stored strictly after this time, such as the newest
   * `storedAt` you have seen.
   */
  storedAfter?: string;
}

export declare namespace Messages {
  export {
    type InboxMessage as InboxMessage,
    type MessageListResponse as MessageListResponse,
    type MessageListParams as MessageListParams,
  };
}
