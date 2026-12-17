'use strict';
const assert = require('node:assert/strict');
const verifyHandler = require('../api/verify.js');

function response() {
  return {
    statusCode: 200,
    headers: {},
    setHeader(k, v) { this.headers[k] = v; },
    status(code) { this.statusCode = code; return this; },
    json(value) { this.body = value; return this; },
    end() { this.ended = true; return this; },
  };
}
function call(method, body) {
  const res = response(); verifyHandler({ method, body }, res); return res;
}
const pageHtml = '<!doctype html><html lang="vi"><head><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><style>body{font-size:16px;padding:env(safe-area-inset-top)}button{min-height:44px;font-size:clamp(16px,2vw,18px)}a:focus-visible{outline:2px solid blue}@media(prefers-reduced-motion:reduce){*{animation:none}}@supports not (backdrop-filter:blur(1px)){.glass{background:#fff}}</style></head><body><a class="skip-link" href="#main">Bỏ qua</a><main id="main"><h1>Nội dung</h1><div aria-live="polite">Sẵn sàng</div></main></body></html>';
const { scanHtml } = require('../lib/report-audit.cjs');
const audit = scanHtml(pageHtml);
const hash = require('node:crypto').createHash('sha256').update(pageHtml).digest('hex');
const reportMarkdown = `# Báo cáo mẫu\n\n## Tổng quan\n- Người/agent thực hiện: Test Agent\n- SHA-256 của file trang: \`${hash}\`\n\n## Reproduced\n\n## Measured\n- Checker: ${audit.fail} FAIL, ${audit.warn} WARN, ${audit.pass} PASS\n- Screenshots desktop 1440 và mobile 390\n\n## Fixed\n\n## Re-verified\n\n## Not verified\n\n## Files & links\n- [Trang fixture](https://example.test/fixture.html)\n\n## Cách tự kiểm chứng\n\n`;

let res = call('GET'); assert.equal(res.statusCode, 405);
res = call('POST', {}); assert.equal(res.statusCode, 400);
res = call('POST', { pageHtml, reportMarkdown }); assert.equal(res.statusCode, 200);
assert.equal(res.body.verdict, 'ĐẠT'); assert.match(res.body.pageSha256, /^[a-f0-9]{64}$/);
assert.equal(res.headers['Cache-Control'], 'no-store');
res = call('POST', { pageHtml, reportMarkdown: reportMarkdown.replace('## Cách tự kiểm chứng', '[TODO: insert screenshot]\n\n## Cách tự kiểm chứng') });
assert.equal(res.body.verdict, 'CHƯA ĐẠT'); assert(res.body.reportChecks.fail.some(x => x.includes('placeholder')));
assert.equal(res.headers['X-Content-Type-Options'], 'nosniff');
const rawCrLf = Buffer.from(pageHtml.replace(/></g, '>\r\n<'), 'utf8');
const normalizedHtml = rawCrLf.toString('utf8').replace(/\r\n/g, '\n');
const rawHash = require('node:crypto').createHash('sha256').update(rawCrLf).digest('hex');
assert.notEqual(rawHash, require('node:crypto').createHash('sha256').update(normalizedHtml).digest('hex'));
const crLfReport = reportMarkdown.replace(hash, rawHash);
res = call('POST', { pageHtml: normalizedHtml, reportMarkdown: crLfReport, pageBytesBase64: rawCrLf.toString('base64') });
assert.equal(res.body.verdict, 'ĐẠT'); assert.equal(res.body.pageSha256, rawHash);
res = call('POST', { reportMarkdown: crLfReport, pageBytesBase64: rawCrLf.toString('base64') });
assert.equal(res.body.verdict, 'ĐẠT'); assert.equal(res.body.pageSha256, rawHash);
res = call('POST', { reportMarkdown, pageBytesBase64: 'not base64!' }); assert.equal(res.statusCode, 400);
res = call('POST', { pageHtml, reportMarkdown, pageBytesBase64: Buffer.from('different').toString('base64') }); assert.equal(res.statusCode, 400);
res = call('POST', { pageHtml, reportMarkdown: reportMarkdown.replace(hash, '0'.repeat(64)) });
assert.equal(res.body.verdict, 'CHƯA ĐẠT'); assert(res.body.reportChecks.fail.some(x => x.includes('SHA-256')));
res = call('POST', { pageHtml: '', reportMarkdown }); assert.equal(res.statusCode, 400);
res = call('POST', { pageHtml: 'x'.repeat(2_000_001), reportMarkdown }); assert.equal(res.statusCode, 413);
res = call('OPTIONS'); assert.equal(res.statusCode, 204);
console.log('PASS · API contract, security headers, valid/tampered reports, exact uploaded-byte SHA-256, input validation, limits, methods, OPTIONS');
