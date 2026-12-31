# Authentication {#authentication}

<span class="developers-label developers-label--public">Public</span>

No credential required for catalog [search](search.md), product detail, price history and [async track/poll](async-workflows.md). Without a key those endpoints use [anonymous rate limits](rate-limits.md). Send an API key to use the higher per-account track, search and product-read quotas.

## Product links and grace period {#product-links}

Pricewatcha returns `product_url` as the buy link. Pass that value on unchanged. Use `product_id` to identify the product. Do not resolve redirects automatically.

Anonymous and free REST responses use a signed Pricewatcha URL by default. Following that URL can pass through an affiliate provider when an approved partnership exists for the current channel.

Until **March 31, 2027**, a verified personal API key can receive direct merchant links on eligible REST requests, free of charge. Send:

```http
Authorization: Bearer pwk_live_…
```

Create a free account, verify the email address, then create a key in [Profile & API Keys](https://pricewatcha.com/profile#api-keys). Registration does not start a paid subscription. After March 31, 2027, regular link terms apply again. Existing paid affiliate-free access remains unaffected.

### REST

Anonymous catalog calls such as `GET /search`, `GET /products/{id}`, `POST /track` and `GET /jobs/{id}` stay on redirect links. The same calls with a verified personal API key can receive direct merchant links while the grace period is active.

While the offer is active, anonymous REST responses include:

- `X-Pricewatcha-Link-Mode`
- `X-Pricewatcha-Link-Entitlement`
- `X-Pricewatcha-Grace-Until`
- `X-Pricewatcha-Registration-URL`
- `X-Pricewatcha-Link-Hint` when the response contains redirect links

### Hosted MCP

Hosted MCP authenticates some connector clients with MCP OAuth. That OAuth session is not a Pricewatcha account and is not forwarded to the Pricewatcha API as a personal API key.

| Tool | Personal API key | Grace-period direct links |
|------|------------------|---------------------------|
| `search_products` | Not supported | No. Catalog calls stay anonymous. |
| `get_product` | Not supported | No. Catalog calls stay anonymous. |
| `get_price_history` | Not supported | No buy link in the payload. |
| `get_job_status` | Not supported | No. The completed product keeps redirect links. |
| `track_product` | Optional `api_key` | Yes, when the key belongs to a verified active account. |
| Watchlist and alert tools | Required `api_key` | Yes, on responses that include product links. |

When a hosted MCP tool receives a grace hint, the JSON payload stays in the first text block and the hint is added as a second informational text block.

Successful tool results remain JSON-compatible with existing clients that read only the first content block.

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
