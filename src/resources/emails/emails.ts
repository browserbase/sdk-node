// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../resource';
import * as DomainsAPI from './domains';
import {
  DomainCreateParams,
  DomainListParams,
  DomainListResponse,
  Domains,
  EmailDomain,
  ListedEmailDomain,
} from './domains';
import * as InboxesAPI from './inboxes/inboxes';
import {
  Inbox,
  InboxCreateParams,
  InboxListParams,
  InboxListResponse,
  InboxUpdateParams,
  Inboxes,
} from './inboxes/inboxes';

export class Emails extends APIResource {
  inboxes: InboxesAPI.Inboxes = new InboxesAPI.Inboxes(this._client);
  domains: DomainsAPI.Domains = new DomainsAPI.Domains(this._client);
}

Emails.Inboxes = Inboxes;
Emails.Domains = Domains;

export declare namespace Emails {
  export {
    Inboxes as Inboxes,
    type Inbox as Inbox,
    type InboxListResponse as InboxListResponse,
    type InboxCreateParams as InboxCreateParams,
    type InboxUpdateParams as InboxUpdateParams,
    type InboxListParams as InboxListParams,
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
