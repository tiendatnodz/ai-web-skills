'use strict';
const crypto = require('node:crypto');

const SECTIONS = [
  ['Tổng quan', /overview|tổng quan/i],
  ['Reproduced', /reproduced|tái hiện|tai hien/i],
  ['Measured', /measured|đo lường|do luong/i],
  ['Fixed', /\bfixed\b|đã sửa|da sua/i],
  ['Re-verified', /re-verified|reverified|kiểm tra lại|kiem tra lai/i],
  ['Not verified', /not verified|chưa kiểm tra|chua kiem tra/i],
  ['Files & links', /files?\s*(?:&|and)\s*links?|tệp và liên kết/i],
  ['Cách tự kiểm chứng', /cách tự kiểm chứng|how to verify yourself|tự kiểm chứng/i],
];
const SUBJECTIVE = [
  /should work/i, /looks good/i, /probably fine/i, /probably works/i,
  /i think it/i, /seems fine/i, /chắc là được/i, /có vẻ ổn/i,
  /nên được/i, /chắc chắn chạy/i,
];
const PLACEHOLDERS = [/\b(?:PLACEHOLDER|TBD|XXX)\b/, /\bTODO\s*:/, /lorem ipsum/i,
  /<(?:your|insert|replace|placeholder|todo|tbd|fill|điền|chèn)[^>\n]{0,80}>/i,
  /\[(?:your|insert|replace|placeholder|todo|tbd|fill|điền|chèn)[^]\n]{0,80}\]/i,
  /…/];
const add = (checks, ok, title, detail, warning = false) => checks.push({ ok, title, detail, warning });

function scanHtml(html) {
  const checks = [];
  const low = html.toLowerCase();
  const ext = (html.match(/https?:\/\/[^\s"'<>]+/g) || []).filter(u => !u.includes('w3.org') && !u.includes('schema.org'));
  add(checks, ext.length === 0, 'External requests', ext.length ? `WARN · External URLs found (${ext.length}): ${ext.slice(0, 3).join(', ')}` : 'PASS · No external requests — fully self-contained', ext.length > 0);

  const visible = html.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ');
  let placeholder = false;
  [/\bPLACEHOLDER\b/i, /lorem ipsum/i, /\bTODO\s*:/i, /\bXXX\b/i].forEach(p => {
    if (p.test(visible)) { add(checks, false, 'Placeholder content', `FAIL · Found placeholder marker ${p} — ship real content`); placeholder = true; }
  });
  if (!placeholder) add(checks, true, 'Placeholder content', 'PASS · No placeholder labels / lorem / TODO in copy');

  let banned = false;
  [['#f4f1ea', 'warm cream'], ['#d97757', 'terracotta'], ['#0b0b0b', 'tinted near-black']].forEach(([hex, label]) => {
    if (low.includes(hex)) { add(checks, false, 'Banned default color', `WARN · ${hex} (${label})`, true); banned = true; }
  });
  if (!banned) add(checks, true, 'Banned default color', 'PASS · No banned default hex values');

  const caps = /text-transform\s*:\s*uppercase/i.test(low);
  add(checks, !caps, 'ALL-CAPS label treatment', caps ? 'WARN · text-transform: uppercase found' : 'PASS · No ALL-CAPS label treatment', caps);
  const monos = low.match(/font-family\s*:[^;]*monospace[^;]*;/g) || [];
  add(checks, monos.length === 0, 'Monospace labels', monos.length ? `WARN · Monospace font-family used ${monos.length}x` : 'PASS · No monospace label treatment', monos.length > 0);

  const radii = low.match(/border-radius\s*:\s*([^;{}]+);/g) || [];
  const simple = new Set();
  radii.forEach(x => {
    const value = x.split(':').slice(1).join(':').replace(';', '').trim();
    if (value.includes('var(') || value === 'inherit' || value.includes('/')) return;
    simple.add(value.replace(/\s+/g, ' '));
  });
  add(checks, simple.size <= 6, 'Radius system', simple.size > 6 ? `WARN · ${simple.size} distinct simple border-radius values` : `PASS · Radius system: ${simple.size} distinct simple values`, simple.size > 6);

  const floors = [
    ['viewport meta', /name="viewport"/i], ['viewport-fit=cover', /viewport-fit=cover/i],
    ['prefers-reduced-motion', /prefers-reduced-motion/i], ['visible focus style', /:focus-visible/i],
    ['aria-live region', /aria-live/i], ['lang attribute', /<html[^>]*lang=/i],
    ['skip link or main landmark', /skip-link|\x3cmain/i], ['safe-area insets', /safe-area-inset/i],
    ['16px+ input font (iOS zoom)', /font-size\s*:\s*16px/i],
    ['touch targets >=44px', /min-height\s*:\s*(4[4-9]|5\d|6\d)px/i],
    ['fluid type clamp()', /clamp\(/i], ['backdrop-filter fallback', /@supports not/i],
  ];
  floors.forEach(([name, pattern]) => add(checks, pattern.test(low), `Required floor: ${name}`, pattern.test(low) ? `PASS · Floor present: ${name}` : `FAIL · Floor missing: ${name}`));

  const copy = html.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ');
  const stats = copy.match(/\b\d{1,3}(?:\.\d+)?\s*%/g) || [];
  add(checks, stats.length === 0, 'Invented-stat smell', stats.length ? `WARN · Percentage figures in copy: ${stats.slice(0, 5).join(', ')}` : 'PASS · No percentage figures to verify', stats.length > 0);

  let gradients = 0;
  (low.match(/background(?:-image)?\s*:\s*([^;{}]+);/g) || []).forEach(decl => {
    gradients += (decl.match(/linear-gradient\(/g) || []).length + (decl.match(/radial-gradient\(/g) || []).length;
  });
  add(checks, gradients <= 12, 'Gradient discipline', gradients > 12 ? `WARN · ${gradients} background gradients` : `PASS · Gradient usage restrained (${gradients} background gradients, masks excluded)`, gradients > 12);

  const opens = (low.match(/<(div|section|main|header|footer|form|button)\b/g) || []).length;
  const closes = (low.match(/<\/(div|section|main|header|footer|form|button)>/g) || []).length;
  add(checks, opens === closes, 'HTML structure sanity', opens === closes ? `PASS · Tag balance OK (${opens} open / ${closes} close)` : `WARN · Tag balance differs: ${opens} open vs ${closes} close`, opens !== closes);

  const fails = checks.filter(c => !c.ok && !c.warning).length;
  const warns = checks.filter(c => c.warning).length;
  const passes = checks.filter(c => c.ok).length;
  return { checks, fail: fails, warn: warns, pass: passes };
}

function verifyReport({ pageHtml, auditHtml = pageHtml, reportMarkdown, pageBytes }) {
  const failures = [];
  const warnings = [];
  const checker = scanHtml(auditHtml);
  for (const [label, pattern] of SECTIONS) {
    const found = reportMarkdown.split(/\r?\n/).some(line => /^#{1,3}\s+/.test(line) && pattern.test(line));
    if (!found) failures.push(`Thiếu heading mục '${label}' trong báo cáo`);
  }

  const summary = reportMarkdown.match(/(\d+)\s*FAIL,\s*(\d+)\s*WARN,\s*(\d+)\s*PASS/i);
  if (!summary) failures.push("Báo cáo thiếu checker summary đầy đủ (cần '0 FAIL, 0 WARN, N PASS')");
  else {
    const claimed = [Number(summary[1]), Number(summary[2]), Number(summary[3])];
    if (claimed[0] !== checker.fail || claimed[1] !== checker.warn || claimed[2] !== checker.pass) {
      failures.push(`Claim checker không khớp: báo cáo ${claimed.join('/')} FAIL/WARN/PASS; API ${checker.fail}/${checker.warn}/${checker.pass}`);
    }
  }
  if (checker.fail || checker.warn) failures.push(`Trang còn ${checker.fail} FAIL, ${checker.warn} WARN — sửa trước khi bàn giao`);

  const author = reportMarkdown.match(/(?:Người\/agent thực hiện|Tác giả|Author)\s*:\s*([^\n]+)/i);
  if (!author || !author[1].trim() || /<.*?>|điền|tên người/i.test(author[1])) failures.push('Thiếu khai báo người/agent thực hiện');

  const pageSha256 = crypto.createHash('sha256').update(pageBytes || Buffer.from(pageHtml, 'utf8')).digest('hex');
  const hash = reportMarkdown.match(/SHA-256[^\n]*?`?([a-f0-9]{64})`?/i);
  if (!hash) failures.push('Thiếu SHA-256 của file trang');
  else if (hash[1].toLowerCase() !== pageSha256) failures.push('SHA-256 không khớp: file trang đã đổi hoặc report gắn nhầm trang');

  if (!reportMarkdown.includes('1440') || !reportMarkdown.includes('390')) failures.push('Báo cáo không nhắc screenshots 1440 + 390');
  for (const pattern of SUBJECTIVE) if (pattern.test(reportMarkdown)) warnings.push(`Phát hiện câu chủ quan '${pattern.source}' — thay bằng số đo/bằng chứng`);
  for (const pattern of PLACEHOLDERS) if (pattern.test(reportMarkdown)) failures.push(`Báo cáo chứa placeholder/chỗ trống: ${pattern.source}`);

  return {
    verdict: failures.length || warnings.length ? 'CHƯA ĐẠT' : 'ĐẠT',
    checkedAt: new Date().toISOString(),
    pageSha256,
    checker: { fail: checker.fail, warn: checker.warn, pass: checker.pass },
    checks: checker.checks,
    reportChecks: { fail: failures, warn: warnings },
    note: 'Tác giả là thông tin tự khai; hash gắn report với bytes HTML, không xác thực danh tính hay ảnh chụp.',
  };
}

module.exports = { scanHtml, verifyReport };
