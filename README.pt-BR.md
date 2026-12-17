# CollabHomes · Dados brasileiros para agentes de IA

[English](README.md) · [70 produtos e preços](https://api.collabhomes.com.br/products) · [Guia de integração](https://api.collabhomes.com.br/developers) · [OpenAPI](https://api.collabhomes.com.br/openapi.json) · [Registro oficial MCP](https://registry.modelcontextprotocol.io/v0.1/servers/br.com.collabhomes%2Fcatalog/versions/latest)

O catálogo MCP permite descobrir **gratuitamente** quais relatórios estão disponíveis e quanto custam. A compra de um relatório é uma chamada separada à API HTTP x402, com USDC na rede Base.

## Como testar sem pagar

1. Adicione `https://api.collabhomes.com.br/mcp` ao seu cliente MCP com transporte Streamable HTTP. Para explorar pelo navegador, abra o [catálogo](https://api.collabhomes.com.br/products).
2. Pesquise com `search_products` e `{"query":"lavouras"}`.
3. Use `describe_product` com `{"id":"nationalPam"}`. O exemplo consulta a produção agrícola de 2025 em Sorriso, código IBGE `5107925`.
4. Para conferir a cotação, rode `node examples/discover.mjs` com Node.js 22 ou superior. O exemplo para no HTTP 402. Nenhuma assinatura ou chave é necessária.

## Exemplos de uso

| Pergunta | Produto | USDC |
| --- | --- | ---: |
| Qual era a população por faixa etária no Censo de 2022? | [População por idade](https://api.collabhomes.com.br/products/nationalCensus) | 0,10 |
| Qual foi a produção de soja e milho em 2025? | [Lavouras](https://api.collabhomes.com.br/products/nationalPam) | 0,10 |
| Qual era o custo de construção por m² em Mato Grosso? | [SINAPI](https://api.collabhomes.com.br/products/sinapiMt) | 0,10 |
| Quais casas estão anunciadas em Sorriso? | [Busca por página](https://api.collabhomes.com.br/products/search) | 0,05 |
| Como um anúncio se compara a imóveis semelhantes? | [Comparáveis](https://api.collabhomes.com.br/products/comparables) | 0,20 |

Confirme a cotação, a rede e o destinatário antes de autorizar uma compra. As duas ferramentas MCP são somente de leitura. Para testar a entrega, use o [ambiente Base Sepolia](https://minha-api-x402.igor-3d2.workers.dev/developers). Nunca informe sua chave privada ou frase de recuperação ao agente.

Os preços dos anúncios estão em reais e não comprovam venda nem avaliação imobiliária. A busca padrão e os relatórios podem usar uma coleta de até 20 minutos atrás. Confira o período e a cobertura de cada fonte.

[Catálogo JSON](https://api.collabhomes.com.br/products.json) · [Guia para agentes](https://api.collabhomes.com.br/llms.txt)
