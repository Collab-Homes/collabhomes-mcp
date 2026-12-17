// Node.js 22+. No external dependencies, credentials, signing or payments.
import assert from 'node:assert/strict';

const base = 'https://api.collabhomes.com.br';
const endpoint = base + '/mcp';
const headers = {
  'Content-Type': 'application/json',
  Accept: 'application/json, text/event-stream',
};
let nextId = 0;
async function rpc(method, params, notify = false) {
  const id = notify ? undefined : ++nextId;
  const response = await fetch(endpoint, {
    method: 'POST', headers, redirect: 'error', signal: AbortSignal.timeout(20000),
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
  });
  if (notify) return assert.equal(response.status, 202);
  assert.equal(response.status, 200);
  const message = await response.json();
  if (message.error) throw new Error(message.error.message);
  assert.equal(message.id, id);
  return message.result;
}

const init = await rpc('initialize', {
  protocolVersion: '2025-11-25', capabilities: {},
  clientInfo: { name: 'collabhomes-discovery-example', version: '1.0.0' },
});
headers['MCP-Protocol-Version'] = init.protocolVersion;
await rpc('notifications/initialized', {}, true);

async function call(name, args) {
  const result = await rpc('tools/call', { name, arguments: args });
  if (result.isError) throw new Error(result.content[0].text);
  return JSON.parse(result.content[0].text);
}
const catalog = await call('search_products', { query: 'Brazil crop' });
assert(catalog.products.some(item => item.id === 'nationalPam'));
const report = await call('describe_product', { id: 'nationalPam' });
console.log(report.english, report.payment.price, report.payment.currency);

// Request a quote for Sorriso, MT. Stop at the challenge. This example has no wallet.
const url = base + '/api/agro/lavouras-2025?codigo=5107925';
assert.equal(report.exampleRequest.url, url);
const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(20000) });
assert.equal(response.status, 402);
const data = JSON.parse(Buffer.from(response.headers.get('payment-required'), 'base64'));
assert.equal(data.x402Version, 2);
assert.equal(data.resource.url, url);
const [offer] = data.accepts;
assert.equal(offer.network, 'eip155:8453');
assert.equal(offer.asset.toLowerCase(), '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913');
assert.equal(offer.amount, String(Math.round(Number(report.payment.price) * 1e6)));
assert.equal(offer.payTo.toLowerCase(), report.payment.payTo.toLowerCase());
console.log('HTTP 402 · Quote received. No payment was made.');
