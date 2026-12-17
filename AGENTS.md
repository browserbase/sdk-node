# Browserbase SDK guide for coding agents

- Docs index: https://docs.browserbase.com/llms.txt
- Plans and limits: https://docs.browserbase.com/account/billing/plans.md
- Auth: set `BROWSERBASE_API_KEY` (get one at https://www.browserbase.com/settings).
- Core pattern: create a session with `client.sessions.create()`, then connect Playwright or Puppeteer over CDP via `session.connectUrl`.
- Persistent logins: create a Context (`client.contexts.create()`) and pass `browserSettings: { context: { id, persist: true } }` to `sessions.create()`.
- Regions: `us-west-2` (default), `us-east-1`, `eu-central-1`, `ap-southeast-1`.
