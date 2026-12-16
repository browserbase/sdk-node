# Certificates

Types:

- <code><a href="./src/resources/certificates.ts">Certificate</a></code>
- <code><a href="./src/resources/certificates.ts">CertificateListResponse</a></code>

Methods:

- <code title="post /v1/certificates">client.certificates.<a href="./src/resources/certificates.ts">create</a>({ ...params }) -> Certificate</code>
- <code title="get /v1/certificates/{id}">client.certificates.<a href="./src/resources/certificates.ts">retrieve</a>(id) -> Certificate</code>
- <code title="get /v1/certificates">client.certificates.<a href="./src/resources/certificates.ts">list</a>() -> CertificateListResponse</code>
- <code title="delete /v1/certificates/{id}">client.certificates.<a href="./src/resources/certificates.ts">delete</a>(id) -> void</code>

# Contexts

Types:

- <code><a href="./src/resources/contexts/contexts.ts">Context</a></code>
- <code><a href="./src/resources/contexts/contexts.ts">ContextCreateResponse</a></code>
- <code><a href="./src/resources/contexts/contexts.ts">ContextUpdateResponse</a></code>

Methods:

- <code title="post /v1/contexts">client.contexts.<a href="./src/resources/contexts/contexts.ts">create</a>({ ...params }) -> ContextCreateResponse</code>
- <code title="get /v1/contexts/{id}">client.contexts.<a href="./src/resources/contexts/contexts.ts">retrieve</a>(id) -> Context</code>
- <code title="put /v1/contexts/{id}">client.contexts.<a href="./src/resources/contexts/contexts.ts">update</a>(id) -> ContextUpdateResponse</code>
- <code title="delete /v1/contexts/{id}">client.contexts.<a href="./src/resources/contexts/contexts.ts">delete</a>(id) -> void</code>

## Cookies

Types:

- <code><a href="./src/resources/contexts/cookies.ts">ContextCookie</a></code>
- <code><a href="./src/resources/contexts/cookies.ts">CookieListResponse</a></code>

Methods:

- <code title="get /v1/contexts/{id}/cookies">client.contexts.cookies.<a href="./src/resources/contexts/cookies.ts">list</a>(id) -> CookieListResponse</code>

# Downloads

Types:

- <code><a href="./src/resources/downloads.ts">Download</a></code>

Methods:

- <code title="get /v1/downloads/{id}">client.downloads.<a href="./src/resources/downloads.ts">retrieve</a>(id) -> Download</code>
- <code title="get /v1/downloads">client.downloads.<a href="./src/resources/downloads.ts">list</a>({ ...params }) -> DownloadsOffsetPage</code>
- <code title="delete /v1/downloads/{id}">client.downloads.<a href="./src/resources/downloads.ts">delete</a>(id) -> void</code>
- <code title="get /v1/downloads/{id}">client.downloads.<a href="./src/resources/downloads.ts">download</a>(id) -> Response</code>

# Extensions

Types:

- <code><a href="./src/resources/extensions.ts">Extension</a></code>

Methods:

- <code title="post /v1/extensions">client.extensions.<a href="./src/resources/extensions.ts">create</a>({ ...params }) -> Extension</code>
- <code title="get /v1/extensions/{id}">client.extensions.<a href="./src/resources/extensions.ts">retrieve</a>(id) -> Extension</code>
- <code title="delete /v1/extensions/{id}">client.extensions.<a href="./src/resources/extensions.ts">delete</a>(id) -> void</code>

# FetchAPI

Types:

- <code><a href="./src/resources/fetch-api.ts">FetchAPICreateResponse</a></code>

Methods:

- <code title="post /v1/fetch">client.fetchAPI.<a href="./src/resources/fetch-api.ts">create</a>({ ...params }) -> FetchAPICreateResponse</code>

# Functions

## Secrets

Types:

- <code><a href="./src/resources/functions/secrets.ts">SecretListResponse</a></code>

Methods:

- <code title="get /v1/functions/{id}/secrets">client.functions.secrets.<a href="./src/resources/functions/secrets.ts">list</a>(id, { ...params }) -> SecretListResponse</code>
- <code title="post /v1/functions/{id}/secrets">client.functions.secrets.<a href="./src/resources/functions/secrets.ts">attach</a>(id, { ...params }) -> void</code>
- <code title="delete /v1/functions/{id}/secrets/{secretId}">client.functions.secrets.<a href="./src/resources/functions/secrets.ts">detach</a>(id, secretId) -> void</code>

# Labels

Types:

- <code><a href="./src/resources/labels.ts">Label</a></code>
- <code><a href="./src/resources/labels.ts">LabelListResponse</a></code>

Methods:

- <code title="post /v1/labels">client.labels.<a href="./src/resources/labels.ts">create</a>({ ...params }) -> Label</code>
- <code title="patch /v1/labels/{labelId}">client.labels.<a href="./src/resources/labels.ts">update</a>(labelId, { ...params }) -> Label</code>
- <code title="get /v1/labels">client.labels.<a href="./src/resources/labels.ts">list</a>({ ...params }) -> LabelListResponse</code>
- <code title="delete /v1/labels/{labelId}">client.labels.<a href="./src/resources/labels.ts">delete</a>(labelId) -> void</code>

# Projects

Types:

- <code><a href="./src/resources/projects.ts">Project</a></code>
- <code><a href="./src/resources/projects.ts">ProjectUsage</a></code>
- <code><a href="./src/resources/projects.ts">ProjectListResponse</a></code>

Methods:

- <code title="get /v1/projects/{id}">client.projects.<a href="./src/resources/projects.ts">retrieve</a>(id) -> Project</code>
- <code title="get /v1/projects">client.projects.<a href="./src/resources/projects.ts">list</a>() -> ProjectListResponse</code>
- <code title="get /v1/projects/{id}/usage">client.projects.<a href="./src/resources/projects.ts">usage</a>(id) -> ProjectUsage</code>

# Search

Types:

- <code><a href="./src/resources/search.ts">SearchWebResponse</a></code>

Methods:

- <code title="post /v1/search">client.search.<a href="./src/resources/search.ts">web</a>({ ...params }) -> SearchWebResponse</code>

# Secrets

Types:

- <code><a href="./src/resources/secrets.ts">Secret</a></code>
- <code><a href="./src/resources/secrets.ts">SecretsKeypair</a></code>
- <code><a href="./src/resources/secrets.ts">SecretListResponse</a></code>

Methods:

- <code title="post /v1/secrets">client.secrets.<a href="./src/resources/secrets.ts">create</a>({ ...params }) -> Secret</code>
- <code title="get /v1/secrets/{id}">client.secrets.<a href="./src/resources/secrets.ts">retrieve</a>(id) -> Secret</code>
- <code title="patch /v1/secrets/{id}">client.secrets.<a href="./src/resources/secrets.ts">update</a>(id, { ...params }) -> Secret</code>
- <code title="get /v1/secrets">client.secrets.<a href="./src/resources/secrets.ts">list</a>({ ...params }) -> SecretListResponse</code>
- <code title="delete /v1/secrets/{id}">client.secrets.<a href="./src/resources/secrets.ts">delete</a>(id) -> void</code>
- <code title="get /v1/secrets/keypair">client.secrets.<a href="./src/resources/secrets.ts">getPublicKey</a>() -> SecretsKeypair</code>

# StaticProxies

Types:

- <code><a href="./src/resources/static-proxies.ts">StaticProxy</a></code>
- <code><a href="./src/resources/static-proxies.ts">StaticProxyListResponse</a></code>

Methods:

- <code title="get /v1/static-proxies">client.staticProxies.<a href="./src/resources/static-proxies.ts">list</a>({ ...params }) -> StaticProxyListResponse</code>

# Sessions

Types:

- <code><a href="./src/resources/sessions/sessions.ts">Session</a></code>
- <code><a href="./src/resources/sessions/sessions.ts">SessionLiveURLs</a></code>
- <code><a href="./src/resources/sessions/sessions.ts">SessionCreateResponse</a></code>
- <code><a href="./src/resources/sessions/sessions.ts">SessionRetrieveResponse</a></code>
- <code><a href="./src/resources/sessions/sessions.ts">SessionListResponse</a></code>
- <code><a href="./src/resources/sessions/sessions.ts">SessionSetLabelsResponse</a></code>

Methods:

- <code title="post /v1/sessions">client.sessions.<a href="./src/resources/sessions/sessions.ts">create</a>({ ...params }) -> SessionCreateResponse</code>
- <code title="get /v1/sessions/{id}">client.sessions.<a href="./src/resources/sessions/sessions.ts">retrieve</a>(id, { ...params }) -> SessionRetrieveResponse</code>
- <code title="post /v1/sessions/{id}">client.sessions.<a href="./src/resources/sessions/sessions.ts">update</a>(id, { ...params }) -> Session</code>
- <code title="get /v1/sessions">client.sessions.<a href="./src/resources/sessions/sessions.ts">list</a>({ ...params }) -> SessionListResponse</code>
- <code title="get /v1/sessions/{id}/debug">client.sessions.<a href="./src/resources/sessions/sessions.ts">debug</a>(id, { ...params }) -> SessionLiveURLs</code>
- <code title="delete /v1/sessions/{id}/artifacts">client.sessions.<a href="./src/resources/sessions/sessions.ts">deleteArtifacts</a>(id) -> void</code>
- <code title="put /v1/sessions/{id}/labels">client.sessions.<a href="./src/resources/sessions/sessions.ts">setLabels</a>(id, { ...params }) -> SessionSetLabelsResponse</code>

## Downloads

Methods:

- <code title="get /v1/sessions/{id}/downloads">client.sessions.downloads.<a href="./src/resources/sessions/downloads.ts">list</a>(id) -> Response</code>

## Logs

Types:

- <code><a href="./src/resources/sessions/logs.ts">SessionLog</a></code>
- <code><a href="./src/resources/sessions/logs.ts">LogListResponse</a></code>

Methods:

- <code title="get /v1/sessions/{id}/logs">client.sessions.logs.<a href="./src/resources/sessions/logs.ts">list</a>(id) -> LogListResponse</code>

## Recording

Types:

- <code><a href="./src/resources/sessions/recording/recording.ts">SessionRecording</a></code>
- <code><a href="./src/resources/sessions/recording/recording.ts">RecordingRetrieveResponse</a></code>

Methods:

- <code title="get /v1/sessions/{id}/recording">client.sessions.recording.<a href="./src/resources/sessions/recording/recording.ts">retrieve</a>(id) -> RecordingRetrieveResponse</code>

### Downloads

Types:

- <code><a href="./src/resources/sessions/recording/downloads.ts">RecordingDownload</a></code>
- <code><a href="./src/resources/sessions/recording/downloads.ts">DownloadCreateResponse</a></code>
- <code><a href="./src/resources/sessions/recording/downloads.ts">DownloadListResponse</a></code>

Methods:

- <code title="post /v1/sessions/{id}/recording/downloads">client.sessions.recording.downloads.<a href="./src/resources/sessions/recording/downloads.ts">create</a>(id) -> DownloadCreateResponse</code>
- <code title="get /v1/sessions/{id}/recording/downloads">client.sessions.recording.downloads.<a href="./src/resources/sessions/recording/downloads.ts">list</a>(id) -> DownloadListResponse</code>

## Uploads

Types:

- <code><a href="./src/resources/sessions/uploads.ts">UploadCreateResponse</a></code>

Methods:

- <code title="post /v1/sessions/{id}/uploads">client.sessions.uploads.<a href="./src/resources/sessions/uploads.ts">create</a>(id, { ...params }) -> UploadCreateResponse</code>

## Replays

Types:

- <code><a href="./src/resources/sessions/replays.ts">ReplayRetrieveResponse</a></code>

Methods:

- <code title="get /v1/sessions/{id}/replays">client.sessions.replays.<a href="./src/resources/sessions/replays.ts">retrieve</a>(id) -> ReplayRetrieveResponse</code>
- <code title="get /v1/sessions/{id}/replays/{pageId}">client.sessions.replays.<a href="./src/resources/sessions/replays.ts">retrievePage</a>(id, pageId) -> Response</code>

# Agents

Types:

- <code><a href="./src/resources/agents/agents.ts">AgentCreateResponse</a></code>
- <code><a href="./src/resources/agents/agents.ts">AgentRetrieveResponse</a></code>
- <code><a href="./src/resources/agents/agents.ts">AgentUpdateResponse</a></code>
- <code><a href="./src/resources/agents/agents.ts">AgentListResponse</a></code>

Methods:

- <code title="post /v1/agents">client.agents.<a href="./src/resources/agents/agents.ts">create</a>({ ...params }) -> AgentCreateResponse</code>
- <code title="get /v1/agents/{agentId}">client.agents.<a href="./src/resources/agents/agents.ts">retrieve</a>(agentId) -> AgentRetrieveResponse</code>
- <code title="patch /v1/agents/{agentId}">client.agents.<a href="./src/resources/agents/agents.ts">update</a>(agentId, { ...params }) -> AgentUpdateResponse</code>
- <code title="get /v1/agents">client.agents.<a href="./src/resources/agents/agents.ts">list</a>({ ...params }) -> AgentListResponse</code>
- <code title="delete /v1/agents/{agentId}">client.agents.<a href="./src/resources/agents/agents.ts">delete</a>(agentId) -> void</code>

## Runs

Types:

- <code><a href="./src/resources/agents/runs.ts">RunCreateResponse</a></code>
- <code><a href="./src/resources/agents/runs.ts">RunRetrieveResponse</a></code>
- <code><a href="./src/resources/agents/runs.ts">RunListResponse</a></code>
- <code><a href="./src/resources/agents/runs.ts">RunListMessagesResponse</a></code>

Methods:

- <code title="post /v1/agents/runs">client.agents.runs.<a href="./src/resources/agents/runs.ts">create</a>({ ...params }) -> RunCreateResponse</code>
- <code title="get /v1/agents/runs/{runId}">client.agents.runs.<a href="./src/resources/agents/runs.ts">retrieve</a>(runId) -> RunRetrieveResponse</code>
- <code title="get /v1/agents/runs">client.agents.runs.<a href="./src/resources/agents/runs.ts">list</a>({ ...params }) -> RunListResponse</code>
- <code title="get /v1/agents/runs/{runId}/messages">client.agents.runs.<a href="./src/resources/agents/runs.ts">listMessages</a>(runId, { ...params }) -> RunListMessagesResponse</code>

# Webhooks

Types:

- <code><a href="./src/resources/webhooks.ts">Webhook</a></code>
- <code><a href="./src/resources/webhooks.ts">WebhookCreateResponse</a></code>
- <code><a href="./src/resources/webhooks.ts">WebhookListResponse</a></code>
- <code><a href="./src/resources/webhooks.ts">WebhookRotateSecretResponse</a></code>

Methods:

- <code title="post /v1/webhooks">client.webhooks.<a href="./src/resources/webhooks.ts">create</a>({ ...params }) -> WebhookCreateResponse</code>
- <code title="get /v1/webhooks/{id}">client.webhooks.<a href="./src/resources/webhooks.ts">retrieve</a>(id) -> Webhook</code>
- <code title="patch /v1/webhooks/{id}">client.webhooks.<a href="./src/resources/webhooks.ts">update</a>(id, { ...params }) -> Webhook</code>
- <code title="get /v1/webhooks">client.webhooks.<a href="./src/resources/webhooks.ts">list</a>({ ...params }) -> WebhookListResponse</code>
- <code title="delete /v1/webhooks/{id}">client.webhooks.<a href="./src/resources/webhooks.ts">delete</a>(id) -> void</code>
- <code title="post /v1/webhooks/{id}/secret">client.webhooks.<a href="./src/resources/webhooks.ts">rotateSecret</a>(id, { ...params }) -> WebhookRotateSecretResponse</code>

# Emails

## Inboxes

Types:

- <code><a href="./src/resources/emails/inboxes/inboxes.ts">Inbox</a></code>
- <code><a href="./src/resources/emails/inboxes/inboxes.ts">InboxListResponse</a></code>

Methods:

- <code title="post /v1/emails/inboxes">client.emails.inboxes.<a href="./src/resources/emails/inboxes/inboxes.ts">create</a>({ ...params }) -> Inbox</code>
- <code title="get /v1/emails/inboxes/{id}">client.emails.inboxes.<a href="./src/resources/emails/inboxes/inboxes.ts">retrieve</a>(id) -> Inbox</code>
- <code title="patch /v1/emails/inboxes/{id}">client.emails.inboxes.<a href="./src/resources/emails/inboxes/inboxes.ts">update</a>(id, { ...params }) -> Inbox</code>
- <code title="get /v1/emails/inboxes">client.emails.inboxes.<a href="./src/resources/emails/inboxes/inboxes.ts">list</a>({ ...params }) -> InboxListResponse</code>
- <code title="delete /v1/emails/inboxes/{id}">client.emails.inboxes.<a href="./src/resources/emails/inboxes/inboxes.ts">delete</a>(id) -> void</code>

### Messages

Types:

- <code><a href="./src/resources/emails/inboxes/messages.ts">InboxMessage</a></code>
- <code><a href="./src/resources/emails/inboxes/messages.ts">MessageListResponse</a></code>

Methods:

- <code title="get /v1/emails/inboxes/{id}/messages">client.emails.inboxes.messages.<a href="./src/resources/emails/inboxes/messages.ts">list</a>(id, { ...params }) -> MessageListResponse</code>

## Domains

Types:

- <code><a href="./src/resources/emails/domains.ts">EmailDomain</a></code>
- <code><a href="./src/resources/emails/domains.ts">ListedEmailDomain</a></code>
- <code><a href="./src/resources/emails/domains.ts">DomainListResponse</a></code>

Methods:

- <code title="post /v1/emails/domains">client.emails.domains.<a href="./src/resources/emails/domains.ts">create</a>({ ...params }) -> EmailDomain</code>
- <code title="get /v1/emails/domains/{id}">client.emails.domains.<a href="./src/resources/emails/domains.ts">retrieve</a>(id) -> EmailDomain</code>
- <code title="get /v1/emails/domains">client.emails.domains.<a href="./src/resources/emails/domains.ts">list</a>({ ...params }) -> DomainListResponse</code>
- <code title="delete /v1/emails/domains/{id}">client.emails.domains.<a href="./src/resources/emails/domains.ts">delete</a>(id) -> void</code>
- <code title="post /v1/emails/domains/{id}/verify">client.emails.domains.<a href="./src/resources/emails/domains.ts">verify</a>(id) -> EmailDomain</code>

# NavigationPolicies

Types:

- <code><a href="./src/resources/navigation-policies.ts">NavigationPolicy</a></code>
- <code><a href="./src/resources/navigation-policies.ts">NavigationPolicyListResponse</a></code>

Methods:

- <code title="post /v1/navigation-policies">client.navigationPolicies.<a href="./src/resources/navigation-policies.ts">create</a>({ ...params }) -> NavigationPolicy</code>
- <code title="get /v1/navigation-policies/{id}">client.navigationPolicies.<a href="./src/resources/navigation-policies.ts">retrieve</a>(id) -> NavigationPolicy</code>
- <code title="patch /v1/navigation-policies/{id}">client.navigationPolicies.<a href="./src/resources/navigation-policies.ts">update</a>(id, { ...params }) -> NavigationPolicy</code>
- <code title="get /v1/navigation-policies">client.navigationPolicies.<a href="./src/resources/navigation-policies.ts">list</a>() -> NavigationPolicyListResponse</code>
- <code title="delete /v1/navigation-policies/{id}">client.navigationPolicies.<a href="./src/resources/navigation-policies.ts">delete</a>(id) -> void</code>
- <code title="get /v1/navigation-policies/{id}/versions/{version}">client.navigationPolicies.<a href="./src/resources/navigation-policies.ts">retrieveVersion</a>(id, version) -> NavigationPolicy</code>
