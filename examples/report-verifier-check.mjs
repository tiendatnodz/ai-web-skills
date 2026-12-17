// Real-browser smoke test for the report-verifier web app.
// Usage: node examples/report-verifier-check.mjs http://localhost:8000/examples/report-verifier.html
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const url = process.argv[2] || 'http://localhost:8000/examples/report-verifier.html';
mkdirSync('screenshots', { recursive: true });
const browser = await chromium.launch();
const errors = [];

try {
  for (const viewport of [
    { name: 'desktop-1440', width: 1440, height: 900 },
    { name: 'mobile-390', width: 390, height: 844 },
  ]) {
    const page = await browser.newPage({ viewport });
    page.on('pageerror', error => errors.push(`${viewport.name}: ${error}`));
    page.on('console', message => { if (message.type() === 'error') errors.push(`${viewport.name}: ${message.text()}`); });
    page.on('requestfailed', request => errors.push(`${viewport.name}: request failed ${request.url()}`));
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.screenshot({ path: `screenshots/report-verifier-${viewport.name}.png`, fullPage: true });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    if (overflow) errors.push(`${viewport.name}: horizontal overflow`);
    console.log(`[${viewport.name}] loaded; horizontal overflow: ${overflow}`);

    if (viewport.name === 'desktop-1440') {
      await page.getByRole('button', { name: 'Nạp ví dụ' }).click();
      await page.getByRole('button', { name: 'Kiểm chứng báo cáo' }).click();
      await page.getByRole('heading', { name: 'ĐẠT' }).waitFor();
      console.log('[demo] valid example verdict: ĐẠT');

      const report = await page.locator('#reportInput').inputValue();
      const tampered = report.replace(/([a-f0-9]{64})/i, '0'.repeat(64));
      await page.locator('#reportInput').fill(tampered);
      await page.getByRole('button', { name: 'Kiểm chứng báo cáo' }).click();
      await page.getByRole('heading', { name: 'CHƯA ĐẠT' }).waitFor();
      console.log('[tamper] wrong page hash verdict: CHƯA ĐẠT');

      await page.getByRole('button', { name: 'Nạp ví dụ' }).click();
      const sampleHtml = await page.locator('#pageInput').inputValue();
      const sampleReport = await page.locator('#reportInput').inputValue();
      const rawHtml = sampleHtml.replace('</body>', '\r\n</body>');
      const rawHash = createHash('sha256').update(rawHtml, 'utf8').digest('hex');
      const oldHash = sampleReport.match(/SHA-256[^\n]*?`?([a-f0-9]{64})`?/i)?.[1];
      if (!oldHash) throw new Error('Sample report has no SHA-256');
      await page.locator('#pageFile').setInputFiles({ name: 'sample-crlf.html', mimeType: 'text/html', buffer: Buffer.from(rawHtml, 'utf8') });
      await page.waitForFunction(() => document.querySelector('#pageMeta').textContent.includes('sample-crlf.html'));
      await page.locator('#reportInput').fill(sampleReport.replace(oldHash, rawHash));
      await page.getByRole('button', { name: 'Kiểm chứng báo cáo' }).click();
      await page.getByRole('heading', { name: 'ĐẠT' }).waitFor();
      console.log('[upload] CRLF bytes preserve SHA-256 through server API: ĐẠT');
    }
    await page.close();
  }
} finally {
  await browser.close();
}

if (errors.length) {
  errors.forEach(error => console.error('[FAIL]', error));
  process.exitCode = 1;
} else {
  console.log('PASS: report verifier browser smoke test and responsive checks clean.');
}
