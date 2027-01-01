# AI Agents & MCP {#mcp}

Pricewatcha exposes a **remote MCP endpoint**: no local installation required. Connect your AI client with the URL below. Available tools include catalog reads (`get_api_status`, `search_products`, `track_product`, `get_job_status`, `get_product`, `get_price_history`), continuous watching (`watch_product`, `unwatch_product`, `list_watchlist`, `get_watch_status`), and price alerts (`create_price_alert`, `list_price_alerts`, `get_price_alert`, `update_price_alert`, `delete_price_alert`). Alert and watchlist tools require a Pricewatcha API key. Alerts can notify on any drop or rise without a numeric threshold; creating an alert also watches the product for scheduler updates.

```
{{MCP_URL}}
```

Catalog tools return Pricewatcha redirect links unless the call includes a verified personal API key. Until **31 March 2027**, that key can receive direct merchant URLs free of charge. Hosted MCP without a personal key stays anonymous. [Register](https://pricewatcha.com/profile#api-keys) and manage keys in [Profile & API Keys](https://pricewatcha.com/profile#api-keys). Registration does not start a paid subscription. Current terms: [https://pricewatcha.com/en/developers](https://pricewatcha.com/en/developers).

For step-by-step setup, see [Claude](#integration-claude), [ChatGPT](#integration-chatgpt), [n8n](#integration-n8n) and [Make](#integration-make) below.
