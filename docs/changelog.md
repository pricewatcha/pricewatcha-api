# Changelog {#changelog}

All notable changes to the **public API contract**, SDKs and MCP server in this repository.

Package / release versioning uses **0.1.x**. HTTP API paths remain `/api/v1`.

## 0.1.8 - 2026-12-31

### Added

- **Signed product redirects:** anonymous and free API responses return a Pricewatcha `product_url` by default. Keep using `product_url` unchanged as the buy link and `product_id` to identify the product. Do not resolve redirects automatically.
- **Channel-specific affiliate handling:** following a Pricewatcha link can pass through an affiliate provider when an approved partnership exists for the current channel.
- **Temporary direct merchant links:** until March 31, 2027, a verified personal API key can receive direct merchant links on eligible authenticated REST requests, free of charge. `track_product` can send that key. Hosted MCP catalog tools currently cannot.
- **Link response headers:** `X-Pricewatcha-Link-Mode`, `X-Pricewatcha-Link-Entitlement`, `X-Pricewatcha-Grace-Until`, `X-Pricewatcha-Registration-URL` and `X-Pricewatcha-Link-Hint`.
- **MCP informational hint:** successful hosted MCP results keep the JSON payload in the first text block and may add a second text block with the grace hint.
- **Documentation:** developer docs, OpenAPI metadata and MCP instructions describe the current link behaviour, header set and authentication limits.

### Compatibility

- Existing integrations should keep reading `product_url` as the buy link. The field remains a URL that can be opened unchanged.
- Extra HTTP headers and the optional second MCP text block do not change the JSON schema.
- HTTP API `/api/v1` and the MCP protocol version are unchanged.
- SDK and MCP packages are bumped to 0.1.8.

## 0.1.7 - 2026-09-07

### Added

- **Watchlist API:** `GET /api/v1/watchlist`, `GET|POST|DELETE /api/v1/products/{productId}/watch` (API key). Watched products are included in the price scheduler (same `user_products` path as the dashboard).
- **`POST /track` options (auth required):** `watch: true` enrolls the product for continuous updates; `refresh: true` forces a re-scrape even when the URL is already in the catalog.
- **Auto-watch:** creating a price alert, or a product-scoped webhook with price events, watches the product for that account.
- **MCP / SDK:** `watch_product`, `unwatch_product`, `list_watchlist`, `get_watch_status`; `track` accepts `watch` / `refresh`.
- **Claude / ChatGPT guides:** watchlist tools and example prompts documented in the connector setup pages.
- **SDK / MCP packages:** bumped to 0.1.7.

## 0.1.6 - 2026-08-26

### Changed

- **Search rate limits:** `GET /api/v1/search` now has its own stacked quotas, separate from generic catalog reads: anonymous ~20 / 60s, ~60 / hour, ~200 / day; authenticated (API key) ~40 / 60s, ~180 / hour, ~1000 / day, keyed per account. Polling the same queries on a short interval returns HTTP `429` with `X-RateLimit-Policy` `search`, `search_hourly`, or `search_daily`.
- **Product read rate limits:** `GET /products/{id}` and `/price-history` keep the per-minute burst and add hourly/daily caps: anonymous ~120 / 60s, ~180 / hour, ~600 / day; authenticated ~240 / 60s, ~540 / hour, ~3000 / day.
- **Abuse notices:** exhausting the anonymous **daily** search or product-read quota (`search_daily` / `read_daily`) counts toward the same IP strike threshold as `track_daily`. After several distinct UTC days the client is asked to contact `info@pricewatcha.com` (`X-Pricewatcha-Restriction: notice`); if there is no reply the IP is blocked. Default restriction scope is all of `/api/v1` except health/discovery.

## 0.1.5 - 2026-08-24

### Changed

- **Search matching:** `GET /api/v1/search?q=` uses case-insensitive **token AND** (all terms must appear; order does not matter) instead of requiring the full query as one contiguous substring. Hyphens, slashes and similar punctuation are normalized to spaces (`Darth-Vader` ≡ `Darth Vader`, `1/6` ≡ `1 6`). Contiguous phrase matches still rank higher. Minus-prefixed exclude terms are unchanged.

## 0.1.4 - 2026-08-23

### Added

- **Directional price alerts:** `notify_on_drop` and `notify_on_rise` on `POST`/`PATCH`/`GET /api/v1/alerts`. Either flag is enough — a numeric threshold is no longer required.
- **MCP alert tools:** `create_price_alert`, `list_price_alerts`, `get_price_alert`, `update_price_alert`, `delete_price_alert` (API key required). Same directional flags as the HTTP API.
- **Google product category:** `google_product_category_id` and `google_product_category_name` on `GET /api/v1/products/{id}`, `GET /api/v1/search` (and MCP `get_product` / `search_products` / completed track jobs). Always present in responses (`null` when unset); search needs no extra query parameter.
- **Search exclude terms:** `GET /api/v1/search?q=` accepts minus-prefixed tokens (e.g. `iPhone 15 -cover -hülle`) to drop products whose name, shop or URL contains those terms. Case-insensitive. `limit` applies after exclusion.
- **Abuse / IP restrictions:** repeated anonymous daily-limit hits may start a grace/notice period (API still works, `X-Pricewatcha-Restriction: notice`), then a block (`403` `access_restricted`). Contact `info@pricewatcha.com`.

## 0.1.3 - 2026-08-17

### Changed

- **Track concurrent slots:** `queued`/`processing` jobs older than the scrape timeout are failed automatically (startup + `POST /track`), so a deploy or hung worker cannot block a client forever.
- **Same-URL retries:** a second `POST /track` for a URL that already has an in-flight job for that client returns the existing `job_id` instead of HTTP 429.

## 0.1.2 - 2026-08-13

### Changed

- **Track rate limits:** anonymous quotas stay at ~2 concurrent / 10 per minute / 40 per hour / 80 per day. Client identity prefers `CF-Connecting-IP` (then `True-Client-IP`, then `X-Forwarded-For`) so Cloudflare edge IPs are not separate buckets.
- **Authenticated track quotas:** API key or login session on `POST /track` receives higher **per-account** limits (~4 concurrent / 20 per minute / 120 per hour / 400 per day). The account is stored on the track job even without a callback.
- MCP callers can be rate-limited by a stable forwarded client id instead of a shared egress IP.

## 0.1.1 - 2026-06-28

### Changed

- Removed Public Preview branding from API docs, OpenAPI spec and SDKs. Discovery status is **available**.

## 0.1.0 - 2026-06-03

Initial release of the public API, official SDKs and remote MCP server.

### Added

- `GET /api/v1/health`
- `GET /api/v1`: discovery document
- `POST /api/v1/track`: async ingestion (**200**, bounded long-poll ~25s)
- `GET /api/v1/jobs/{jobId}`
- `GET /api/v1/products/{productId}`
- `GET /api/v1/products/{productId}/price-history`
- `GET /api/v1/search?q=`
- `GET /api/v1/openapi.json`
- Demo catalog: `demo_iphone_15_pro`, `demo_galaxy_s24`
- Rate limit response headers on v1 endpoints
- **API keys**: `POST /api/keys`, `GET /api/keys`, `DELETE /api/keys/{id}` (`pwk_live_...`)
- **Alerts**: `POST/GET/PATCH/DELETE /api/v1/alerts` (API key required)
- **Webhooks**: full CRUD at `/api/v1/webhooks`, test delivery, delivery logs (API key required)
- **Official MCP server**: remote HTTP at `{{MCP_URL}}` (no API key for MCP connection)
- **Docs**: API key as default credential; login session token for [headless key bootstrap](headless-bootstrap.md) only

### Notes

- Read endpoints remain open without authentication; API keys required for alerts and webhooks
- Endpoints and fields may change without notice

---

**Official documentation (full guides):** https://pricewatcha.com/en/developers
