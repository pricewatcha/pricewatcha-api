# Authentication {#authentication}

<span class="developers-label developers-label--public">Public</span>

No credential required for catalog [search](search.md), product detail, price history and [async track/poll](async-workflows.md). Without a key those endpoints use [anonymous rate limits](rate-limits.md). Send an API key to use the higher per-account track, search and product-read quotas.

## Product links and grace period {#product-links}

Pricewatcha provides product links through its own redirects by default. When an existing affiliate partnership is confirmed and the current channel is approved, Pricewatcha may earn a commission.

Until **31 March 2027**, verified users receive direct merchant links with a personal API key, free of charge and without an affiliate redirect. [Register for free](https://pricewatcha.com/profile#api-keys) and manage keys in [Profile & API Keys](https://pricewatcha.com/profile#api-keys). Registration does not start a paid subscription. After 31 March 2027, regular link terms apply again. Existing paid `affiliate_free` entitlements remain unchanged.

Anonymous access remains free. Hosted MCP catalog calls stay anonymous unless the tool sends a personal API key. MCP OAuth is not yet tied to a Pricewatcha account. While the offer is active, anonymous REST responses with redirect links include `X-Pricewatcha-Link-Hint`, `X-Pricewatcha-Link-Mode`, `X-Pricewatcha-Link-Entitlement` and `X-Pricewatcha-Grace-Until`. Learn more: [https://pricewatcha.com/en/developers](https://pricewatcha.com/en/developers).

<span class="developers-label developers-label--auth">Requires auth</span>

Protected API v1 endpoints (alerts, webhooks, authenticated track callbacks) use:

```http
Authorization: Bearer pwk_live_…
```

| Credential | Format | When to use |
|------------|--------|-------------|
| **API key** | `pwk_live_…` | **Recommended** for scripts, agents, n8n and server integrations. Create in [Profile & API Keys](https://pricewatcha.com/profile#api-keys). |
| **Login session token** | JWT from `POST {{SITE_BASE}}/api/auth/login` | Website UI and [headless key bootstrap](#api-keys-headless-bootstrap) only |

Do not use the login session token for alerts, webhooks or other API v1 calls once you have an API key.

See [Access model](#access-model) for which routes are public vs authenticated.

---

**Official documentation (full guides):** https://pricewatcha.com/en/developers
