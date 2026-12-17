# CollabHomes · Brazilian data for AI agents

[Português](README.pt-BR.md) · [Browse 70 APIs](https://api.collabhomes.com.br/products) · [Developer guide](https://api.collabhomes.com.br/developers) · [OpenAPI](https://api.collabhomes.com.br/openapi.json) · [Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/br.com.collabhomes%2Fcatalog/versions/latest)

Find a Brazilian municipality by IBGE code, check its crop production or compare property asking prices in Sorriso, Mato Grosso. **Discovery is free.** The remote MCP server returns product details, prices and request examples. Full reports are separate HTTP x402 requests paid in USDC on Base.

## Connect

Add a remote **Streamable HTTP** server in your MCP client. No API key or wallet is needed for discovery.

```text
https://api.collabhomes.com.br/mcp
```

For clients that accept an `mcpServers` configuration with a URL, merge this entry into the existing configuration.

```json
{
  "mcpServers": {
    "collabhomes": { "url": "https://api.collabhomes.com.br/mcp" }
  }
}
```

The endpoint accepts MCP requests over POST. To explore in a browser, open the [catalog](https://api.collabhomes.com.br/products).

## Try a research question

> Find the report for soybean, corn and cotton production in Sorriso, Brazil. Show the data year, request URL and quoted price. Stop before payment.

| Tool | Arguments | Result |
| --- | --- | --- |
| `search_products` | `{"query":"Brazil crop"}` | Matching products with IDs, prices and methods |
| `describe_product` | `{"id":"nationalPam"}` | Coverage, parameters, sample request, illustrative output and payment terms |

Sorriso's IBGE code is `5107925`. Run the [Node.js 22+ example](examples/discover.mjs) to call both tools and inspect the unsigned HTTP 402 quote. No dependencies or credentials are required.

```sh
node examples/discover.mjs
```

## Choose a report

| Product | Coverage | USDC per request |
| --- | --- | ---: |
| [Municipality lookup](https://api.collabhomes.com.br/products/brazilLocality) | Brazil, by name, state or IBGE code | 0.05 |
| [Age groups](https://api.collabhomes.com.br/products/nationalCensus) | Brazil, 2022 census | 0.10 |
| [Crop production](https://api.collabhomes.com.br/products/nationalPam) | Brazil, 2025 IBGE PAM | 0.10 |
| [Construction costs](https://api.collabhomes.com.br/products/sinapiMt) | Mato Grosso, historical SINAPI series | 0.10 |
| [Property search](https://api.collabhomes.com.br/products/search) | Sorriso, per page | 0.05 |
| [Comparable properties](https://api.collabhomes.com.br/products/comparables) | Sorriso, by listing ID | 0.20 |

Prices are examples. Check the live offer before authorizing any paid request. The MCP tools cannot sign, pay or retrieve paid data. For a test purchase, use the [Base Sepolia sandbox](https://minha-api-x402.igor-3d2.workers.dev/developers). Never send private keys or seed phrases to a tool.

Property amounts are asking prices in BRL. They do not establish sales or appraisals. Standard property searches and reports may use listings collected up to 20 minutes earlier. Historical data reflects the stated period. Check coverage and limitations for each product.

[Machine-readable catalog](https://api.collabhomes.com.br/products.json) · [Agent guide](https://api.collabhomes.com.br/llms.txt) · [Server manifest](server.json)

This repository contains integration documentation and a client example. CollabHomes hosts the service.
