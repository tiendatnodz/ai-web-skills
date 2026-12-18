#!/usr/bin/env python3
"""validate-skills.py — validate every SKILL.md in skills/.

Checks: frontmatter exists, has name + description, name matches
folder name, file is non-empty. Exit 1 on any failure.

Usage: python3 tools/validate-skills.py
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
failures = 0

for skill_dir in sorted((ROOT / "skills").iterdir()):
    if not skill_dir.is_dir():
        continue
    skill_file = skill_dir / "SKILL.md"
    label = skill_dir.name
    if not skill_file.exists():
        print(f"[FAIL] {label}: SKILL.md missing")
        failures += 1
        continue
    text = skill_file.read_text(encoding="utf-8")
    m = re.match(r"^---\n(.*?)\n---\n", text, flags=re.S)
    if not m:
        print(f"[FAIL] {label}: frontmatter missing or malformed")
        failures += 1
        continue
    fm = m.group(1)
    name = re.search(r"^name:\s*(.+)$", fm, flags=re.M)
    desc = re.search(r"^description:\s*(.+)$", fm, flags=re.M)
    if not name or name.group(1).strip() != label:
        print(f"[FAIL] {label}: frontmatter name must match folder name")
        failures += 1
        continue
    if not desc or len(desc.group(1).strip()) < 20:
        print(f"[FAIL] {label}: description too short (must say when to use it)")
        failures += 1
        continue
    if len(text) < 500:
        print(f"[WARN] {label}: SKILL.md is short ({len(text)} chars) — consider more detail")
    print(f"[PASS] {label}: name + description OK ({len(text)} chars)")

# Repository integration checks: routes and attribution files must not drift.
skill_dirs = sorted(p.name for p in (ROOT / "skills").iterdir() if p.is_dir())
readme = (ROOT / "README.md").read_text(encoding="utf-8")
agents = (ROOT / "AGENTS.md").read_text(encoding="utf-8")
master = (ROOT / "SKILL.md").read_text(encoding="utf-8")
count = re.search(r"Skills included[^\n]*\((\d+) skill", readme, re.I)
if not count or int(count.group(1)) != len(skill_dirs):
    print(f"[FAIL] README skill count does not match directories ({len(skill_dirs)})")
    failures += 1
else:
    print(f"[PASS] README skill count matches ({len(skill_dirs)})")
for skill in skill_dirs:
    if f"`{skill}`" not in readme:
        print(f"[FAIL] README missing skill listing: {skill}")
        failures += 1
    route = ROOT / "skills" / skill / "SKILL.md"
    if str(route.relative_to(ROOT)) in agents and not route.is_file():
        print(f"[FAIL] AGENTS route missing: {route.relative_to(ROOT)}")
        failures += 1
required_docs = [
    "docs/DELIVERY-MODES.md", "docs/PREMIUM-DESIGN-BAR.md",
    "docs/DESIGN-BRIEF-TEMPLATE.md", "docs/DESIGN-REVIEW-RUBRIC.md",
    "docs/ASSET-AND-COPY-TRUTH.md", "docs/THIRD-PARTY-NOTICES.md",
    "NOTICE", "LICENSE.txt", "licenses/Apache-2.0.txt",
    "licenses/CC-BY-4.0.txt",
]
for rel in required_docs:
    if not (ROOT / rel).is_file():
        print(f"[FAIL] Required design integration / notice file missing: {rel}")
        failures += 1
    else:
        print(f"[PASS] Required file present: {rel}")
for source, repo in [
    ("Anthropic `frontend-design`", "anthropics/skills"),
    ("NextLevelBuilder `ui-ux-pro-max-skill`", "nextlevelbuilder/ui-ux-pro-max-skill"),
    ("Leonxlnx `taste-skill`", "leonxlnx/taste-skill"),
    ("Damir Sokolovsky `unslop`", "heydamir/unslop"),
]:
    notices = (ROOT / "docs/THIRD-PARTY-NOTICES.md").read_text(encoding="utf-8")
    if source not in notices or repo not in notices:
        print(f"[FAIL] Source attribution incomplete: {source}")
        failures += 1
    else:
        print(f"[PASS] Source attribution present: {source}")
if "design-intelligence" not in master or "design-intelligence" not in agents:
    print("[FAIL] Master skill / AGENTS does not route visual tasks through design-intelligence")
    failures += 1
else:
    print("[PASS] Master routing includes design-intelligence")

delivery_doc = "docs/DELIVERY-MODES.md"
workflow = (ROOT / "docs/AI-WORKFLOW.md").read_text(encoding="utf-8")
for label, text in [("SKILL.md", master), ("AGENTS.md", agents),
                    ("README.md", readme), ("docs/AI-WORKFLOW.md", workflow)]:
    if delivery_doc not in text:
        print(f"[FAIL] {label} does not route through {delivery_doc}")
        failures += 1
    else:
        print(f"[PASS] {label} routes through source-first delivery modes")
for label, text in [("SKILL.md", master), ("AGENTS.md", agents),
                    ("docs/AI-WORKFLOW.md", workflow)]:
    if "ask_user" not in text and "use `ask_user`" not in text:
        print(f"[FAIL] {label} does not require a final delivery-mode choice")
        failures += 1
    else:
        print(f"[PASS] {label} includes the final delivery-mode question")
premium_doc = "docs/PREMIUM-DESIGN-BAR.md"
for label, text in [("SKILL.md", master), ("AGENTS.md", agents),
                    ("README.md", readme), ("docs/AI-WORKFLOW.md", workflow)]:
    if premium_doc not in text:
        print(f"[FAIL] {label} does not route visual tasks through {premium_doc}")
        failures += 1
    else:
        print(f"[PASS] {label} routes visual tasks through premium design bar")
legacy_single_file_rules = [
    "package the frontend as one self-contained HTML file",
    "Final frontend artifact: one independently openable",
    "package the frontend as one self-contained HTML file",
]
for label, text in [("SKILL.md", master), ("AGENTS.md", agents),
                    ("README.md", readme), ("docs/AI-WORKFLOW.md", workflow)]:
    if any(rule in text for rule in legacy_single_file_rules):
        print(f"[FAIL] {label} still mandates a single-HTML-only output")
        failures += 1

print(f"\n{'FAIL' if failures else 'PASS'}: {failures} failure(s)")
sys.exit(1 if failures else 0)
