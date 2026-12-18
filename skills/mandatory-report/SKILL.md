---
name: mandatory-report
description: After finishing any web page, write a Markdown report file and send it to the user. Use for every completed web task. Covers the report template, what evidence it must contain, and how the report verifier web checks it.
license: MIT
---

# Mandatory Report — every finished web gets a report file

> Làm xong 1 web là phải tự làm 1 file báo cáo MD để gửi lại cho
> user. Không có báo cáo = chưa xong việc.

A web task is not done when the code is written. It is done when the
user receives a Markdown report that proves what was built, what was
checked, what was fixed, and what was not verified. The report is a
deliverable, not an afterthought.

## When this skill applies

- Every completed web page, redesign, or fix — no exceptions.
- Small copy change? Still write a short report (template below,
  fill only what applies, mark the rest "Không áp dụng" with a reason).
- Pure question with no code change? No report needed. Say so.

## The report file

- **Name:** `BAO-CAO-<ten-trang>-<YYYY-MM-DD>.md` (or
  `REPORT-<page>-<date>.md`). Example:
  `BAO-CAO-trang-gioi-thieu-2026-12-06.md`.
- **Location:** project root, or `reports/` if the project has one.
  Always mention the exact filename in your final message.
- **Template:** `docs/REPORT-TEMPLATE.md` — copy it, fill every
  section. An empty section is a failed report.
- **Generate it with evidence, not memory:** run the tools first,
  then paste their real output into the report. Use
  `tools/generate-report.py` to scaffold, then fill the human parts.

## What the report must contain (all sections, no exceptions)

1. **Tổng quan** — what was built/changed, for whom, source-project tree,
   chosen delivery mode, and any authorized backend/API boundary.
2. **Reproduced / Tái hiện** — exact command/route/interaction + result.
3. **Measured / Đo lường** — real test/checker output, build/test commands
   where applicable, API results, screenshot sizes viewed, and timings.
   If a single-file export was selected, include its self-contained/offline
   checks and exact hash. Paste real output, do not paraphrase.
4. **Fixed / Đã sửa** — every warning/error found + the change that
   fixed it, in order. Include checker-bug fixes.
5. **Re-verified / Kiểm tra lại** — same reproduction as (2), now
   passing, with output.
6. **Not verified / Chưa kiểm tra** — what you could not check and
   why. An honest "Not verified" is required; an empty one is a lie.
7. **Files & links** — page file, report file, repo/commit if pushed.
8. **How to verify yourself** — exact commands for the user to
   re-run (checker, Playwright, open the page).

## Rules

- **Paste real tool output.** Never write numbers from memory.
  If the checker said `21 PASS, 0 WARN, 0 FAIL`, write exactly that.
- **Claims must match reality.** If the report claims "0 WARN" but
  the page actually has warnings, the report is false and the task
  fails verification. The verifier web checks this automatically.
- **No subjective claims.** No "looks good", "should work",
  "probably fine" without a screenshot/measurement attached.
- **Fix before reporting.** Every warning/error found during the
  task is fixed in the same session (zero-warning policy,
  `evidence-first` skill) and listed in section 4.
- **Send it to the user.** Attach/present the report file in your
  final message, with its exact filename. A report left only in the
  workspace was not sent.

## Verifying a report (by anyone, including the user)

Use the verifier web: `examples/report-verifier.html` — paste the
page HTML and the report MD, click "Kiểm chứng", get a verdict
(ĐẠT / CHƯA ĐẠT) with reasons, and export a verification report.

Or from the terminal:

```bash
python3 tools/verify-report.py <page.html> <report.md>
# exit 0 = ĐẠT, exit 1 = CHƯA ĐẠT (reasons printed)
```

The verifier checks all 8 required headings, the checker claim
against a fresh run on the provided page, zero FAIL/WARN, declared
author/agent, page SHA-256, screenshot viewport references, known
subjective phrases, and placeholders.

**Provenance limitation:** author/agent name is self-declared. SHA-256
binds the report to the exact page contents and detects a changed or
misattached page, but neither proves who authored the report nor
whether someone fabricated the evidence. For identity assurance, add
a trusted digital signature outside this client-side tool. The
verifier checks that viewport sizes are mentioned; it does not view
or authenticate screenshot files. AI must still open screenshots and
say honestly if it could not.

A report that fails verification means the task is not done —
fix the page or the report, re-verify, re-send.

## Checklist

- [ ] Report file created with the naming convention, all 8 sections filled
- [ ] Checker output pasted from a real run (0 FAIL, 0 WARN)
- [ ] Every warning/error listed in "Fixed" with its fix
- [ ] "Not verified" honest and specific
- [ ] Report verified (web verifier or `verify-report.py`): ĐẠT
- [ ] Report file presented/sent to the user with exact filename
