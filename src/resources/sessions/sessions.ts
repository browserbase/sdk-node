// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../resource';
import { isRequestOptions } from '../../core';
import * as Core from '../../core';
import * as LabelsAPI from '../labels';
import * as DownloadsAPI from './downloads';
import { Downloads } from './downloads';
import * as LogsAPI from './logs';
import { LogListResponse, Logs, SessionLog } from './logs';
import * as ReplaysAPI from './replays';
import { ReplayRetrieveResponse, Replays } from './replays';
import * as UploadsAPI from './uploads';
import { UploadCreateParams, UploadCreateResponse, Uploads } from './uploads';
import * as RecordingAPI from './recording/recording';
import { Recording, RecordingRetrieveResponse, SessionRecording } from './recording/recording';

export class Sessions extends APIResource {
  downloads: DownloadsAPI.Downloads = new DownloadsAPI.Downloads(this._client);
  logs: LogsAPI.Logs = new LogsAPI.Logs(this._client);
  recording: RecordingAPI.Recording = new RecordingAPI.Recording(this._client);
  uploads: UploadsAPI.Uploads = new UploadsAPI.Uploads(this._client);
  replays: ReplaysAPI.Replays = new ReplaysAPI.Replays(this._client);

  /**
   * Create a Session
   */
  create(params?: SessionCreateParams, options?: Core.RequestOptions): Core.APIPromise<SessionCreateResponse>;
  create(options?: Core.RequestOptions): Core.APIPromise<SessionCreateResponse>;
  create(
    params: SessionCreateParams | Core.RequestOptions = {},
    options?: Core.RequestOptions,
  ): Core.APIPromise<SessionCreateResponse> {
    if (isRequestOptions(params)) {
      return this.create({}, params);
    }
    const { api_timeout, ...body } = params;
    return this._client.post('/v1/sessions', { body: { timeout: api_timeout, ...body }, ...options });
  }

  /**
   * Get a Session
   */
  retrieve(
    id: string,
    query?: SessionRetrieveParams,
    options?: Core.RequestOptions,
  ): Core.APIPromise<SessionRetrieveResponse>;
  retrieve(id: string, options?: Core.RequestOptions): Core.APIPromise<SessionRetrieveResponse>;
  retrieve(
    id: string,
    query: SessionRetrieveParams | Core.RequestOptions = {},
    options?: Core.RequestOptions,
  ): Core.APIPromise<SessionRetrieveResponse> {
    if (isRequestOptions(query)) {
      return this.retrieve(id, {}, query);
    }
    return this._client.get(`/v1/sessions/${id}`, { query, ...options });
  }

  /**
   * Update a Session
   */
  update(id: string, body: SessionUpdateParams, options?: Core.RequestOptions): Core.APIPromise<Session> {
    return this._client.post(`/v1/sessions/${id}`, { body, ...options });
  }

  /**
   * List Sessions
   */
  list(query?: SessionListParams, options?: Core.RequestOptions): Core.APIPromise<SessionListResponse>;
  list(options?: Core.RequestOptions): Core.APIPromise<SessionListResponse>;
  list(
    query: SessionListParams | Core.RequestOptions = {},
    options?: Core.RequestOptions,
  ): Core.APIPromise<SessionListResponse> {
    if (isRequestOptions(query)) {
      return this.list({}, query);
    }
    return this._client.get('/v1/sessions', { query, ...options });
  }

  /**
   * Session Live URLs
   */
  debug(
    id: string,
    query?: SessionDebugParams,
    options?: Core.RequestOptions,
  ): Core.APIPromise<SessionLiveURLs>;
  debug(id: string, options?: Core.RequestOptions): Core.APIPromise<SessionLiveURLs>;
  debug(
    id: string,
    query: SessionDebugParams | Core.RequestOptions = {},
    options?: Core.RequestOptions,
  ): Core.APIPromise<SessionLiveURLs> {
    if (isRequestOptions(query)) {
      return this.debug(id, {}, query);
    }
    return this._client.get(`/v1/sessions/${id}/debug`, { query, ...options });
  }

  /**
   * Permanently delete recording artifacts and CDP logs for a finished session.
   * Repeating the request is safe, including after a partial failure.
   */
  deleteArtifacts(id: string, options?: Core.RequestOptions): Core.APIPromise<void> {
    return this._client.delete(`/v1/sessions/${id}/artifacts`, {
      ...options,
      headers: { Accept: '*/*', ...options?.headers },
    });
  }

  /**
   * Atomically replace a session's labels. Returns the response after the assignment
   * commits.
   */
  setLabels(
    id: string,
    body: SessionSetLabelsParams,
    options?: Core.RequestOptions,
  ): Core.APIPromise<SessionSetLabelsResponse> {
    return this._client.put(`/v1/sessions/${id}/labels`, { body, ...options });
  }
}

export interface Session {
  id: string;

  createdAt: string;

  expiresAt: string;

  /**
   * Indicates if the Session was created to be kept alive upon disconnections
   */
  keepAlive: boolean;

  /**
   * The Project ID linked to the Session.
   */
  projectId: string;

  /**
   * Bytes used via the [Proxy](/features/stealth-mode#proxies-and-residential-ips)
   */
  proxyBytes: number;

  /**
   * The region where the Session is running.
   */
  region: 'us-west-2' | 'us-east-1' | 'eu-central-1' | 'ap-southeast-1';

  startedAt: string;

  status: 'PENDING' | 'RUNNING' | 'ERROR' | 'TIMED_OUT' | 'COMPLETED';

  updatedAt: string;

  /**
   * Optional. The Context linked to the Session.
   */
  contextId?: string;

  endedAt?: string;

  /**
   * The navigation policy the Session ran under. Absent when the Session ran without
   * a navigation policy.
   */
  riskPolicy?: Session.RiskPolicy;

  /**
   * Size of the browser used for the session.
   */
  size?: 'regular' | 'large' | 'xlarge';

  /**
   * Arbitrary user metadata to attach to the session. To learn more about user
   * metadata, see [User Metadata](/features/sessions#user-metadata).
   */
  userMetadata?: { [key: string]: unknown };
}

export namespace Session {
  /**
   * The navigation policy the Session ran under. Absent when the Session ran without
   * a navigation policy.
   */
  export interface RiskPolicy {
    /**
     * The navigation policy's ID: the `browserSettings.riskPolicyId` you sent, or your
     * project's default if you sent none.
     */
    id: string;

    /**
     * The version of the policy the Session ran under. A policy starts at version 1
     * and each update makes the next one. A Session that recorded no version
     * reports 1.
     */
    version: number;
  }
}

export interface SessionLiveURLs {
  debuggerFullscreenUrl: string;

  debuggerUrl: string;

  pages: Array<SessionLiveURLs.Page>;

  wsUrl: string;
}

export namespace SessionLiveURLs {
  export interface Page {
    id: string;

    debuggerFullscreenUrl: string;

    debuggerUrl: string;

    faviconUrl: string;

    title: string;

    url: string;
  }
}

export interface SessionCreateResponse extends Session {
  /**
   * WebSocket URL to connect to the Session.
   */
  connectUrl: string;

  /**
   * HTTP URL to connect to the Session.
   */
  seleniumRemoteUrl: string;

  /**
   * Signing key to use when connecting to the Session via HTTP.
   */
  signingKey: string;
}

export interface SessionRetrieveResponse extends Session {
  /**
   * WebSocket URL to connect to the Session.
   */
  connectUrl?: string;

  /**
   * Browserbase returns label IDs and current names only when includeLabels is true.
   * An empty array means the session has no labels.
   */
  labels?: Array<SessionRetrieveResponse.Label>;

  /**
   * HTTP URL to connect to the Session.
   */
  seleniumRemoteUrl?: string;

  /**
   * Signing key to use when connecting to the Session via HTTP.
   */
  signingKey?: string;
}

export namespace SessionRetrieveResponse {
  /**
   * A project-owned session label.
   */
  export interface Label {
    /**
     * Stable identifier of the label.
     */
    id: string;

    /**
     * Display name, unique ignoring case within the project.
     */
    name: string;
  }
}

export type SessionListResponse = Array<Session>;

export interface SessionSetLabelsResponse {
  labels: Array<LabelsAPI.Label>;
}

export interface SessionCreateParams {
  browserSettings?: SessionCreateParams.BrowserSettings;

  /**
   * The uploaded Extension ID. See
   * [Upload Extension](/reference/api/upload-an-extension).
   */
  extensionId?: string;

  /**
   * Set to true to keep the session alive even after disconnections. Available on
   * the Hobby Plan and above.
   */
  keepAlive?: boolean;

  /**
   * Label names to assign after creation. Creates missing labels automatically.
   * Assignment is best-effort and does not delay or fail session creation.
   */
  labels?: Array<string>;

  /**
   * The Project ID. Can be found in
   * [Settings](https://www.browserbase.com/settings). Optional - if not provided,
   * the project will be inferred from the API key.
   */
  projectId?: string;

  /**
   * Proxy configuration. Can be true for default proxy, or an array of proxy
   * configurations.
   */
  proxies?:
    | Array<
        | SessionCreateParams.BrowserbaseProxyConfig
        | SessionCreateParams.ExternalProxyConfig
        | SessionCreateParams.NoneProxyConfig
      >
    | boolean;

  /**
   * Supplementary proxy settings. Optional.
   */
  proxySettings?: SessionCreateParams.ProxySettings;

  /**
   * The region where the Session should run.
   */
  region?: 'us-west-2' | 'us-east-1' | 'eu-central-1' | 'ap-southeast-1';

  /**
   * Set to true to load the browser extension the Stagehand SDK uses, provided by
   * Browserbase, into the session. A Stagehand client can pass an object with its
   * details instead, which also loads it.
   */
  stagehand?: SessionCreateParams.StagehandSettings | boolean;

  /**
   * Duration in seconds after which the session will automatically end. Defaults to
   * the Project's `defaultTimeout`. Minimum 60 seconds, maximum 21600 seconds (6
   * hours).
   */
  api_timeout?: number;

  /**
   * Arbitrary user metadata to attach to the session. To learn more about user
   * metadata, see [User Metadata](/features/sessions#user-metadata).
   */
  userMetadata?: { [key: string]: unknown };
}

export namespace SessionCreateParams {
  export interface BrowserSettings {
    /**
     * @deprecated Advanced Browser Stealth Mode. Deprecated: use `verified` instead.
     */
    advancedStealth?: boolean;

    /**
     * An optional list of allowed domains for the session. If you pass one or more
     * domains, Browserbase restricts top-level (main-frame) page navigations to the
     * listed domains and their subdomains. For example, `example.com` also permits
     * `www.example.com` and `a.b.example.com`, but not `notexample.com`. Matching is
     * domain-based, not full-URL. An empty list (the default) disables the restriction
     * entirely. Browserbase enforces only main-frame navigations; it does not block
     * iframe/subframe loads or other in-page resource requests (images, scripts, XHR,
     * etc.).
     */
    allowedDomains?: Array<string>;

    /**
     * Enable or disable ad blocking in the browser. Defaults to `false`.
     */
    blockAds?: boolean;

    /**
     * Custom selector for captcha image. See
     * [Custom Captcha Solving](/features/stealth-mode#custom-captcha-solving)
     */
    captchaImageSelector?: string;

    /**
     * Custom selector for captcha input. See
     * [Custom Captcha Solving](/features/stealth-mode#custom-captcha-solving)
     */
    captchaInputSelector?: string;

    context?: BrowserSettings.Context;

    /**
     * The uploaded Extension ID. See
     * [Upload Extension](/reference/api/upload-an-extension).
     */
    extensionId?: string;

    /**
     * Set `true` to ignore TLS certificate errors in the browser session (for example,
     * to reach hosts with expired or self-signed certificates). When omitted, your
     * project's default applies.
     */
    ignoreCertificateErrors?: boolean;

    /**
     * Enable or disable session logging. Defaults to `true`.
     */
    logSession?: boolean;

    /**
     * Operating system for stealth mode. Valid values: windows, mac, linux, mobile,
     * tablet
     */
    os?: 'windows' | 'mac' | 'linux' | 'mobile' | 'tablet';

    /**
     * Enable or disable session recording. Defaults to `true`.
     */
    recordSession?: boolean;

    /**
     * Navigation policy to enforce for the session. Must belong to the session's
     * project and be enabled. The session keeps the policy as it was when the session
     * started; later edits apply to sessions that start afterwards. Browserbase
     * enforces it only when navigation policy enforcement is enabled for the project.
     */
    riskPolicyId?: string;

    /**
     * Size of the browser. Larger sizes provide more resources to improve performance
     * for intensive tasks. Defaults to `regular`. Browserbase records `large` and
     * `xlarge` sessions as a single video of all tabs; see
     * [Large and xlarge sessions](https://docs.browserbase.com/platform/browser/observability/session-replay#large-and-xlarge-sessions).
     */
    size?: 'regular' | 'large' | 'xlarge';

    /**
     * Enable or disable captcha solving in the browser. Defaults to `true`.
     */
    solveCaptchas?: boolean;

    /**
     * Verified Browser Mode
     */
    verified?: boolean;

    /**
     * The page's size. Without one, a session's page is 2560x1440, or 1280x720 with
     * Verified (384x696 for mobile, 800x1200 for tablet). A Verified session keeps a
     * custom viewport, up to 3840x2160, only if Browserbase turns on custom viewports
     * for your project; otherwise it gets its platform's default. Any session's
     * viewport is at most 16384x16384.
     */
    viewport?: BrowserSettings.Viewport;
  }

  export namespace BrowserSettings {
    export interface Context {
      /**
       * The Context ID.
       */
      id: string;

      /**
       * Whether or not to persist the context after browsing. Defaults to `false`.
       */
      persist?: boolean;
    }

    /**
     * The page's size. Without one, a session's page is 2560x1440, or 1280x720 with
     * Verified (384x696 for mobile, 800x1200 for tablet). A Verified session keeps a
     * custom viewport, up to 3840x2160, only if Browserbase turns on custom viewports
     * for your project; otherwise it gets its platform's default. Any session's
     * viewport is at most 16384x16384.
     */
    export interface Viewport {
      /**
       * The height of the page in CSS pixels.
       */
      height: number;

      /**
       * The width of the page in CSS pixels.
       */
      width: number;
    }
  }

  export interface BrowserbaseProxyConfig {
    /**
     * Type of proxy. Always use 'browserbase' for the Browserbase managed proxy
     * network.
     */
    type: 'browserbase';

    /**
     * Domain pattern for which this proxy should be used. If omitted, defaults to all
     * domains. Optional.
     */
    domainPattern?: string;

    /**
     * Geographic location for the proxy. Optional.
     */
    geolocation?: BrowserbaseProxyConfig.Geolocation;

    /**
     * ID of a managed static proxy assigned to your organization. Cannot be combined
     * with geolocation.
     */
    proxyId?: string;
  }

  export namespace BrowserbaseProxyConfig {
    /**
     * Geographic location for the proxy. Optional.
     */
    export interface Geolocation {
      /**
       * Country code in ISO 3166-1 alpha-2 format
       */
      country: string;

      /**
       * Name of the city. Use spaces for multi-word city names. Optional.
       */
      city?: string;

      /**
       * US state code (2 characters). Must also specify US as the country. Optional.
       */
      state?: string;
    }
  }

  export interface ExternalProxyConfig {
    /**
     * Server URL for external proxy. Required.
     */
    server: string;

    /**
     * Type of proxy. Always 'external' for this config.
     */
    type: 'external';

    /**
     * Domain pattern for which this proxy should be used. If omitted, defaults to all
     * domains. Optional.
     */
    domainPattern?: string;

    /**
     * Password for external proxy authentication. Optional.
     */
    password?: string;

    /**
     * Username for external proxy authentication. Optional.
     */
    username?: string;
  }

  export interface NoneProxyConfig {
    /**
     * Type of proxy. Always 'none' for this config.
     */
    type: 'none';

    /**
     * Domain pattern for which this proxy should be used. If omitted, defaults to all
     * domains. Optional.
     */
    domainPattern?: string;
  }

  /**
   * Supplementary proxy settings. Optional.
   */
  export interface ProxySettings {
    /**
     * The TLS certificate IDs to trust. Optional.
     */
    caCertificates?: Array<string>;
  }

  /**
   * Details a Stagehand client sends about itself. The API returns 400 for keys it
   * does not recognize.
   */
  export interface StagehandSettings {
    /**
     * The Stagehand client that created the session.
     */
    clientInfo?: StagehandSettings.ClientInfo;

    /**
     * SHA-256 fingerprint of the Stagehand extension build the client ships with, as
     * 64 lowercase hex characters. The API does not verify it.
     */
    extensionFingerprint?: string;

    /**
     * The Stagehand protocol version the client speaks, as a SemVer 2.0.0 string.
     */
    protocolVersion?: string;
  }

  export namespace StagehandSettings {
    /**
     * The Stagehand client that created the session.
     */
    export interface ClientInfo {
      /**
       * Name of the Stagehand client.
       */
      name: string;

      /**
       * Version of the Stagehand client.
       */
      version: string;
    }
  }
}

export interface SessionRetrieveParams {
  /**
   * Include the session's label IDs and current names.
   */
  includeLabels?: boolean;
}

export interface SessionUpdateParams {
  /**
   * Set to `REQUEST_RELEASE` to request that the session complete. Use before
   * session's timeout to avoid additional charges.
   */
  status: 'REQUEST_RELEASE';

  /**
   * The Project ID. Can be found in
   * [Settings](https://www.browserbase.com/settings). Optional - if not provided,
   * the project will be inferred from the API key.
   */
  projectId?: string;
}

export interface SessionListParams {
  /**
   * Query sessions by user metadata. See
   * [Querying Sessions by User Metadata](/features/sessions#querying-sessions-by-user-metadata)
   * for the schema of this query.
   */
  q?: string;

  status?: 'PENDING' | 'RUNNING' | 'ERROR' | 'TIMED_OUT' | 'COMPLETED';
}

export interface SessionDebugParams {
  /**
   * Time-to-live of the generated live view URLs, in seconds. If omitted, the URLs
   * expire with the session, up to a maximum of 21600 seconds (6 hours).
   */
  expiresIn?: number;
}

export interface SessionSetLabelsParams {
  /**
   * Complete replacement set of label names. Empty clears assignments; missing names
   * create labels.
   */
  labels: Array<string>;
}

Sessions.Downloads = Downloads;
Sessions.Logs = Logs;
Sessions.Recording = Recording;
Sessions.Uploads = Uploads;
Sessions.Replays = Replays;

export declare namespace Sessions {
  export {
    type Session as Session,
    type SessionLiveURLs as SessionLiveURLs,
    type SessionCreateResponse as SessionCreateResponse,
    type SessionRetrieveResponse as SessionRetrieveResponse,
    type SessionListResponse as SessionListResponse,
    type SessionSetLabelsResponse as SessionSetLabelsResponse,
    type SessionCreateParams as SessionCreateParams,
    type SessionRetrieveParams as SessionRetrieveParams,
    type SessionUpdateParams as SessionUpdateParams,
    type SessionListParams as SessionListParams,
    type SessionDebugParams as SessionDebugParams,
    type SessionSetLabelsParams as SessionSetLabelsParams,
  };

  export { Downloads as Downloads };

  export { Logs as Logs, type SessionLog as SessionLog, type LogListResponse as LogListResponse };

  export {
    Recording as Recording,
    type SessionRecording as SessionRecording,
    type RecordingRetrieveResponse as RecordingRetrieveResponse,
  };

  export {
    Uploads as Uploads,
    type UploadCreateResponse as UploadCreateResponse,
    type UploadCreateParams as UploadCreateParams,
  };

  export { Replays as Replays, type ReplayRetrieveResponse as ReplayRetrieveResponse };
}
