#!/usr/bin/env node
/** Smoke-test the standalone browser verifier with a tiny DOM stub. No npm dependencies. */
import fs from 'node:fs';
import vm from 'node:vm';
import { webcrypto } from 'node:crypto';
import { TextEncoder } from 'node:util';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { verifyReport } = require('../lib/report-audit.cjs');

const page = new URL('../examples/report-verifier.html', import.meta.url);
const source = fs.readFileSync(page, 'utf8');
const match = source.match(/<script>([\s\S]*?)<\/script>/);
if (!match) throw new Error('Could not locate inline verifier script');

function element() {
  const e = {
    value: '', textContent: '', innerHTML: '', className: '', disabled: false,
    dataset: {}, files: [], listeners: {},
    classList: { contains(token) { return e.className.split(/\s+/).includes(token); } },
    addEventListener(name, fn) { e.listeners[name] = fn; },
    scrollIntoView() {},
  };
  return e;
}
const selectors = [
  '#pageInput', '#reportInput', '#result', '#liveStatus', '#verifyBtn',
  '#clearBtn', '#sampleBtn', '#pageFile', '#reportFile', '#pageMeta', '#reportMeta',
];
const nodes = Object.fromEntries(selectors.map(s => [s, element()]));
const document = {
  querySelector(selector) { return nodes[selector] || (nodes[selector] = element()); },
  createElement() { return { click() {}, set href(_) {}, set download(_) {} }; },
};
let apiAvailable = true;
const fetch = async (url, options) => {
  if (!apiAvailable) throw new Error('simulated API outage');
  if (url !== '/api/verify' || options.method !== 'POST') throw new Error('unexpected API request');
  const body = JSON.parse(options.body);
  const result = verifyReport({ pageHtml: body.pageHtml, reportMarkdown: body.reportMarkdown });
  return { ok: true, json: async () => result };
};
const context = { document, crypto: webcrypto, TextEncoder, Uint8Array, Blob, URL, Date, console, fetch };
vm.runInNewContext(match[1], context, { filename: 'report-verifier.inline.js' });

function expect(name, ok) {
  if (!ok) throw new Error(`FAIL: ${name}`);
  console.log(`[PASS] ${name}`);
}

await nodes['#sampleBtn'].listeners.click();
await nodes['#verifyBtn'].listeners.click();
expect('synthetic passing sample returns ĐẠT', nodes['#result'].dataset.verdict === 'ĐẠT');

nodes['#pageInput'].value += '<!-- tampered -->';
await nodes['#verifyBtn'].listeners.click();
expect('changed page fails the reported SHA-256', nodes['#result'].dataset.verdict === 'CHƯA ĐẠT');

await nodes['#sampleBtn'].listeners.click();
nodes['#reportInput'].value = nodes['#reportInput'].value.replace('0 FAIL, 0 WARN, 21 PASS', '4 FAIL, 2 WARN, 15 PASS');
await nodes['#verifyBtn'].listeners.click();
expect('false checker claim fails', nodes['#result'].dataset.verdict === 'CHƯA ĐẠT');

apiAvailable = false;
await nodes['#sampleBtn'].listeners.click();
await nodes['#verifyBtn'].listeners.click();
expect('verifier fails closed when API is unavailable', nodes['#result'].dataset.verdict === 'CHƯA ĐẠT');
expect('API outage is visible in the result', nodes['#result'].innerHTML.includes('API verifier'));

console.log('\n5/5 browser-verifier smoke tests passed.');
