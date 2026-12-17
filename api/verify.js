'use strict';
const { verifyReport } = require('../lib/report-audit.cjs');
const MAX_PAGE = 2_000_000;
const MAX_REPORT = 1_000_000;
const MAX_PAGE_BASE64 = Math.ceil(MAX_PAGE / 3) * 4;
const normalizeHtmlText = value => value.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');

module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  try {
    let body = req.body;
    if (typeof body === 'string') body = JSON.parse(body);
    if (!body || typeof body !== 'object' || Array.isArray(body)) return res.status(400).json({ error: 'Expected JSON object.' });
    let { pageHtml, reportMarkdown } = body;
    const { pageBytesBase64 } = body;
    if (typeof reportMarkdown !== 'string') return res.status(400).json({ error: 'Required field: reportMarkdown (string).' });
    if (pageHtml !== undefined && typeof pageHtml !== 'string') return res.status(400).json({ error: 'pageHtml must be a string when provided.' });
    if (pageBytesBase64 !== undefined && typeof pageBytesBase64 !== 'string') return res.status(400).json({ error: 'pageBytesBase64 must be a string when provided.' });
    if (Buffer.byteLength(reportMarkdown, 'utf8') > MAX_REPORT) return res.status(413).json({ error: 'reportMarkdown exceeds 1 MB limit.' });
    if (!reportMarkdown.trim()) return res.status(400).json({ error: 'reportMarkdown must not be empty.' });

    let pageBytes;
    if (pageBytesBase64 !== undefined) {
      if (!pageBytesBase64 || !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(pageBytesBase64)) return res.status(400).json({ error: 'pageBytesBase64 must be canonical base64 for uploaded UTF-8 HTML bytes.' });
      if (pageBytesBase64.length > MAX_PAGE_BASE64) return res.status(413).json({ error: 'pageBytesBase64 exceeds the 2 MB decoded limit.' });
      pageBytes = Buffer.from(pageBytesBase64, 'base64');
      if (!pageBytes.length) return res.status(400).json({ error: 'Uploaded page bytes must not be empty.' });
      if (pageBytes.length > MAX_PAGE) return res.status(413).json({ error: 'Uploaded page bytes exceed 2 MB.' });
      if (pageBytes.toString('base64') !== pageBytesBase64) return res.status(400).json({ error: 'Invalid base64 encoding.' });
      let decoded;
      try { decoded = new TextDecoder('utf-8', { fatal: true }).decode(pageBytes); }
      catch { return res.status(400).json({ error: 'Uploaded page bytes must be valid UTF-8.' }); }
      if (pageHtml !== undefined && normalizeHtmlText(decoded) !== normalizeHtmlText(pageHtml)) return res.status(400).json({ error: 'pageBytesBase64 does not match pageHtml text.' });
      if (pageHtml === undefined) pageHtml = decoded;
    }
    if (typeof pageHtml !== 'string' || !pageHtml.trim()) return res.status(400).json({ error: 'Provide non-empty pageHtml or pageBytesBase64.' });
    if (Buffer.byteLength(pageHtml, 'utf8') > MAX_PAGE) return res.status(413).json({ error: 'pageHtml exceeds 2 MB limit.' });

    const result = verifyReport({ pageHtml, reportMarkdown, pageBytes });
    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ error: `Invalid request: ${error.message}` });
  }
};
