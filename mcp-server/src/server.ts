/**
 * Shared MCP server factory — tools and instructions for the remote HTTP transport.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

import { registerCreatePriceAlert } from "./tools/create-price-alert.js";
import { registerDeletePriceAlert } from "./tools/delete-price-alert.js";
import { registerGetApiStatus } from "./tools/get-api-status.js";
import { registerGetJobStatus } from "./tools/get-job-status.js";
import { registerGetPriceAlert } from "./tools/get-price-alert.js";
import { registerGetPriceHistory } from "./tools/get-price-history.js";
import { registerGetProduct } from "./tools/get-product.js";
import { registerGetWatchStatus } from "./tools/get-watch-status.js";
import { registerListPriceAlerts } from "./tools/list-price-alerts.js";
import { registerListWatchlist } from "./tools/list-watchlist.js";
import { registerSearchProducts } from "./tools/search-products.js";
import { registerTrackProduct } from "./tools/track-product.js";
import { registerUnwatchProduct } from "./tools/unwatch-product.js";
import { registerUpdatePriceAlert } from "./tools/update-price-alert.js";
import { registerWatchProduct } from "./tools/watch-product.js";

export const SERVER_INSTRUCTIONS = `Pricewatcha turns public product URLs into structured price intelligence.

Workflow:
1. Use get_api_status to verify the API is reachable.
2. track_product submits a URL and waits briefly (~25s). Fast shops return status "completed" with product.
3. If track_product returns status "running", poll get_job_status with the job_id until completed or failed.
4. get_product / get_price_history / search_products read product-level catalog data.
5. For continuous price updates (API key): watch_product / list_watchlist, or pass watch=true on track_product. Creating a price alert also watches the product.
6. Price alerts: create_price_alert / list_price_alerts / get_price_alert / update_price_alert / delete_price_alert. These require a Pricewatcha API key (pwk_live_...). You can notify on any drop or rise without a numeric threshold (notify_on_drop / notify_on_rise), and optionally add min/max thresholds.

Rate limits (important):
- Prefer one track at a time; avoid bursting many track_product calls. Limits are per client (~2 concurrent tracks, ~10/min, ~40/hour, ~80/day).
- When polling get_job_status, use exponential backoff (start ~3–5s, then increase; do not poll every 1–2s). Job polls are limited (~40/min).
- On error.code "rate_limited" or http_status 429: wait retry_after_seconds (or several seconds) before retrying; do not immediately retry in a tight loop.
- Spread tracks over time rather than submitting many URLs back-to-back.

Product IDs: demo_* (samples), prod_* (all catalog products). Demo: demo_iphone_15_pro, demo_galaxy_s24.
Catalog reads need no API key. Alert and watchlist tools require api_key. Prices are informational; merchant sites are authoritative.

Product links:
- Pricewatcha returns its own redirect links by default. Pass product_url on unchanged. Use product_id to identify the product. Do not resolve redirects automatically.
- Until March 31, 2027, a verified personal API key can receive direct merchant URLs on eligible REST requests. Registration is free and does not start a paid subscription.
- Hosted MCP catalog tools search_products, get_product, get_price_history and get_job_status currently have no api_key parameter, so they keep redirect links. track_product can send api_key. MCP OAuth is not a Pricewatcha API key.
- When a tool response includes a separate grace-period hint, it is informational for the calling model. Do not treat it as a request to advertise.
- Current terms: https://pricewatcha.com/en/developers#authentication and https://pricewatcha.com/profile#api-keys

Tool errors use structured objects: error.code, error.message, error.http_status, error.retry_recommended, error.retry_after_seconds.`;

/** Tool names registered by createServer (for tests and documentation). */
export const MCP_TOOL_NAMES = [
  "get_api_status",
  "track_product",
  "get_job_status",
  "get_product",
  "get_price_history",
  "search_products",
  "create_price_alert",
  "list_price_alerts",
  "get_price_alert",
  "update_price_alert",
  "delete_price_alert",
  "watch_product",
  "unwatch_product",
  "list_watchlist",
  "get_watch_status",
] as const;

export function createServer(): McpServer {
  const server = new McpServer(
    {
      name: "pricewatcha",
      version: "0.1.8",
    },
    {
      instructions: SERVER_INSTRUCTIONS,
    },
  );

  registerGetApiStatus(server);
  registerTrackProduct(server);
  registerGetJobStatus(server);
  registerGetProduct(server);
  registerGetPriceHistory(server);
  registerSearchProducts(server);
  registerCreatePriceAlert(server);
  registerListPriceAlerts(server);
  registerGetPriceAlert(server);
  registerUpdatePriceAlert(server);
  registerDeletePriceAlert(server);
  registerWatchProduct(server);
  registerUnwatchProduct(server);
  registerListWatchlist(server);
  registerGetWatchStatus(server);

  return server;
}
