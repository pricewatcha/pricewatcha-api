# AI Agents & MCP {#mcp}

Pricewatcha exposes a **remote MCP endpoint**: no local installation required. Connect your AI client with the URL below. Available tools include catalog reads (`get_api_status`, `search_products`, `track_product`, `get_job_status`, `get_product`, `get_price_history`), continuous watching (`watch_product`, `unwatch_product`, `list_watchlist`, `get_watch_status`), and price alerts (`create_price_alert`, `list_price_alerts`, `get_price_alert`, `update_price_alert`, `delete_price_alert`). Alert and watchlist tools require a Pricewatcha API key. Alerts can notify on any drop or rise without a numeric threshold; creating an alert also watches the product for scheduler updates.

```
{{MCP_URL}}
```

Hosted MCP catalog tools `search_products`, `get_product`, `get_price_history` and `get_job_status` currently have no `api_key` parameter. Those calls stay anonymous, so product links remain Pricewatcha redirects. `track_product` accepts an optional personal API key and can receive direct merchant URLs through March 31, 2027 when the key belongs to a verified active account. MCP OAuth authorizes the connector session and is not a Pricewatcha API key. Create a free key in [Profile & API Keys](https://pricewatcha.com/profile#api-keys). Registration does not start a paid subscription. Details: [Authentication](#authentication).

For step-by-step setup, see [Claude](#integration-claude), [ChatGPT](#integration-chatgpt), [n8n](#integration-n8n) and [Make](#integration-make) below.
