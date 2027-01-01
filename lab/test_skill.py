"""Offline checks for Dream skill structure, links, hygiene and budgets."""
from pathlib import Path
import re
import subprocess
import tempfile
import unittest

REPO_ROOT = Path(__file__).resolve().parent.parent
SKILL_REL = Path("skills/dream/SKILL.md")
REFS_REL = Path("skills/dream/references")
OPENAI_YAML_REL = Path("skills/dream/agents/openai.yaml")

COUNT_WORDS = {
    "one": 1, "two": 2, "three": 3, "four": 4, "five": 5, "six": 6,
    "seven": 7, "eight": 8, "nine": 9, "ten": 10, "eleven": 11, "twelve": 12,
}
COUNT_PHRASE_RE = re.compile(
    r"\b(" + "|".join(COUNT_WORDS) + r"|\d+)\s+reference guides\b", re.IGNORECASE
)
LEAK_RE = re.compile(r"\b(zendo|metafy|tama|cortex|rook)\b", re.IGNORECASE)
LINK_RE = re.compile(r"(?<!\!)\[[^\]]+\]\(([^)]+)\)")
README_REF_RE = re.compile(
    r"^\|\s*\[`([^`]+)`\]\(skills/dream/references/([^)]+)\)\s*\|", re.MULTILINE
)
SKILL_MAX_BYTES = 7000
REF_MIN_BYTES = 100
REF_MAX_BYTES = 7000
TOTAL_REFS_MAX_BYTES = 47000
GREATNESS = "greatness.md"
GREATNESS_ENTRY_DOCS = (SKILL_REL, REFS_REL / "judgment.md", REFS_REL / "simulacrum.md")
GREATNESS_STEPS = (
    "trace-a-choice-to-its-teachers", "compile-it-into-stages", "direct-by-taking-away",
    "build-the-judge-who-would-send-it-back", "run-the-loop",
)
GREATNESS_PAGE = ["MASTERS", "PRINCIPLE", "STAGES", "BAR", "KILL"]


def tracked_files(root: Path, rel_dir: str) -> list[Path]:
    """Return tracked files under rel_dir via git when available, else glob."""
    if (root / ".git").exists():
        out = subprocess.check_output(
            ["git", "-C", str(root), "ls-files", "--", rel_dir], text=True
        )
        return sorted(root / line for line in out.splitlines() if line.strip())
    base = root / rel_dir
    return sorted(p for p in base.rglob("*") if p.is_file()) if base.exists() else []


def tracked_references(root: Path) -> list[Path]:
    return [p for p in tracked_files(root, str(REFS_REL)) if p.suffix == ".md"]


def github_slug(heading: str) -> str:
    text = heading.strip().lower()
    text = re.sub(r"[^\w\s-]", "", text)
    return text.replace(" ", "-")


def extract_headings(text: str) -> set[str]:
    slugs, counts, in_fence = set(), {}, False
    for line in text.splitlines():
        if line.lstrip().startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        match = re.match(r"^#{1,6}\s+(.+?)\s*$", line)
        if not match:
            continue
        base = github_slug(match.group(1))
        seen = counts.get(base, 0)
        counts[base] = seen + 1
        slugs.add(base if seen == 0 else f"{base}-{seen}")
    return slugs


def strip_fences(text: str) -> str:
    lines, in_fence = [], False
    for line in text.splitlines():
        if line.lstrip().startswith("```"):
            in_fence = not in_fence
            continue
        if not in_fence:
            lines.append(line)
    return "\n".join(lines)


def validate_frontmatter_and_metadata(root: Path) -> None:
    text = (root / SKILL_REL).read_text(encoding="utf-8")
    match = re.match(r"^---\n(.*?)\n---\n", text, re.DOTALL)
    if not match:
        raise ValueError("SKILL.md missing YAML frontmatter")
    fields = {}
    for line in match.group(1).splitlines():
        if ":" in line:
            key, val = line.split(":", 1)
            fields[key.strip()] = val.strip().strip("\"'")
    if fields.get("name") != "dream":
        raise ValueError(f"unexpected skill name: {fields.get('name')!r}")
    if not fields.get("description"):
        raise ValueError("SKILL.md description must be non-empty")
    if fields.get("license") != "MIT":
        raise ValueError(f"unexpected skill license: {fields.get('license')!r}")
    yaml_path = root / OPENAI_YAML_REL
    if not yaml_path.is_file():
        raise ValueError("missing agents/openai.yaml")
    icon_match = re.search(r"^\s*icon_large:\s*[\"']?([^\"'\n]+)[\"']?\s*$",
                           yaml_path.read_text(encoding="utf-8"), re.MULTILINE)
    if not icon_match:
        raise ValueError("agents/openai.yaml missing icon_large")
    icon_path = (root / "skills/dream" / icon_match.group(1).strip()).resolve()
    if not icon_path.is_file():
        raise ValueError(f"missing icon asset: {icon_match.group(1)}")


def validate_markdown_links(root: Path, skill_docs: list[Path]) -> None:
    headings_cache: dict[Path, set[str]] = {}
    readme = root / "README.md"
    targets = [(doc, False) for doc in skill_docs] + [(readme, True)]
    for path, skill_only in targets:
        text = strip_fences(path.read_text(encoding="utf-8"))
        for raw in LINK_RE.findall(text):
            target = raw.strip().split()[0]
            if re.match(r"^[a-zA-Z][a-zA-Z0-9+.-]*:", target):
                continue
            if skill_only and not target.startswith("skills/dream/"):
                continue
            file_part, _, anchor = target.partition("#")
            dest = path if not file_part else (path.parent / file_part).resolve()
            if not dest.exists():
                raise ValueError(f"{path.name}: broken link {target!r}")
            if anchor:
                if dest not in headings_cache:
                    headings_cache[dest] = extract_headings(dest.read_text(encoding="utf-8"))
                if anchor not in headings_cache[dest]:
                    raise ValueError(f"{path.name}: broken anchor {target!r}")


def validate_readme_references(root: Path, refs: list[Path]) -> None:
    text = (root / "README.md").read_text(encoding="utf-8")
    rows = README_REF_RE.findall(text)
    names = []
    for label, target in rows:
        if label != target:
            raise ValueError(f"README reference label/target mismatch: {label} vs {target}")
        names.append(target)
    if len(names) != len(set(names)):
        raise ValueError("duplicate reference entries in README.md")
    expected = {p.name for p in refs}
    if set(names) != expected:
        raise ValueError(f"README references {sorted(names)} != tracked {sorted(expected)}")
    count_match = COUNT_PHRASE_RE.search(text)
    if not count_match:
        raise ValueError("README.md missing '<count> reference guides' phrase")
    token = count_match.group(1).lower()
    stated = int(token) if token.isdigit() else COUNT_WORDS[token]
    if stated != len(refs):
        raise ValueError(f"README says {count_match.group(1)!r} reference guides, expected {len(refs)}")


def validate_text_hygiene(files: list[Path]) -> None:
    for path in files:
        raw = path.read_bytes()
        text = raw.decode("utf-8")
        if "\r" in text:
            raise ValueError(f"{path.name}: contains CR/CRLF line endings")
        if not text.endswith("\n"):
            raise ValueError(f"{path.name}: missing trailing newline")
        bad = [ord(ch) for ch in text if ord(ch) < 0x20 and ch not in ("\t", "\n")]
        if bad:
            raise ValueError(f"{path.name}: contains control char(s) {bad[:5]}")


def validate_no_project_leaks(files: list[Path]) -> None:
    for path in files:
        match = LEAK_RE.search(path.read_text(encoding="utf-8"))
        if match:
            raise ValueError(f"{path.name}: leaked project name {match.group(0)!r}")


def validate_structure_and_budgets(skill_path: Path, refs: list[Path]) -> None:
    skill_bytes = skill_path.stat().st_size
    if skill_bytes > SKILL_MAX_BYTES:
        raise ValueError(f"SKILL.md too large: {skill_bytes} > {SKILL_MAX_BYTES}")
    total = 0
    for ref in refs:
        size = ref.stat().st_size
        text = ref.read_text(encoding="utf-8")
        if not text.startswith("# "):
            raise ValueError(f"{ref.name}: must start with '# '")
        if size <= REF_MIN_BYTES or size > REF_MAX_BYTES:
            raise ValueError(f"{ref.name}: size {size} outside ({REF_MIN_BYTES}, {REF_MAX_BYTES}]")
        total += size
    if total > TOTAL_REFS_MAX_BYTES:
        raise ValueError(f"total references size {total} > {TOTAL_REFS_MAX_BYTES}")


def validate_greatness_loop(root: Path) -> None:
    """The study, its one-page record and its judge stay reachable and in working order."""
    guide = root / REFS_REL / GREATNESS
    text = guide.read_text(encoding="utf-8")
    slugs = [github_slug(h) for h in re.findall(r"^## (.+)$", strip_fences(text), re.MULTILINE)]
    if slugs != list(GREATNESS_STEPS):
        raise ValueError(f"{GREATNESS}: steps {slugs} != {list(GREATNESS_STEPS)}")
    page = re.search(r"^```text\n(.*?)^```$", text, re.MULTILINE | re.DOTALL)
    fields = re.findall(r"^([A-Z]+)\s", page.group(1), re.MULTILINE) if page else []
    if fields != GREATNESS_PAGE:
        raise ValueError(f"{GREATNESS}: study page fields {fields} != {GREATNESS_PAGE}")
    for rel in GREATNESS_ENTRY_DOCS:
        links = LINK_RE.findall(strip_fences((root / rel).read_text(encoding="utf-8")))
        if not any(Path(link.partition("#")[0]).name == GREATNESS for link in links):
            raise ValueError(f"{rel.name}: no route to {GREATNESS}")
    if "simulacrum.md" not in LINK_RE.findall(strip_fences(text)):
        raise ValueError(f"{GREATNESS}: no route on to simulacrum.md")


class SkillIntegrityTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.skill = REPO_ROOT / SKILL_REL
        cls.tracked_skill = tracked_files(REPO_ROOT, "skills/dream")
        refs_root = (REPO_ROOT / REFS_REL).resolve()
        cls.refs = [p for p in cls.tracked_skill if p.suffix == ".md" and p.resolve().is_relative_to(refs_root)]
        cls.text_files = [REPO_ROOT / "README.md", cls.skill, REPO_ROOT / OPENAI_YAML_REL, *cls.refs]

    def test_skill_frontmatter_and_metadata(self):
        validate_frontmatter_and_metadata(REPO_ROOT)

    def test_markdown_links_and_anchors(self):
        validate_markdown_links(REPO_ROOT, [self.skill, *self.refs])

    def test_readme_reference_table_matches_tracked_references(self):
        validate_readme_references(REPO_ROOT, self.refs)

    def test_lf_only_utf8_and_clean_control_chars(self):
        validate_text_hygiene(self.text_files)

    def test_no_project_name_leaks_in_tracked_skill_files(self):
        tracked = [p for p in self.tracked_skill if p.suffix in (".md", ".yaml", ".svg")]
        validate_no_project_leaks([REPO_ROOT / "README.md", *tracked])

    def test_reference_structure_and_byte_budgets(self):
        validate_structure_and_budgets(self.skill, self.refs)

    def test_greatness_loop_is_reachable_and_complete(self):
        validate_greatness_loop(REPO_ROOT)

    def test_greatness_validator_is_able_to_fail(self):
        docs = [*GREATNESS_ENTRY_DOCS, REFS_REL / GREATNESS]
        breaks = [
            (SKILL_REL, GREATNESS, "depth.md", "SKILL.md: no route"),
            (REFS_REL / "judgment.md", GREATNESS, "depth.md", "judgment.md: no route"),
            (REFS_REL / "simulacrum.md", GREATNESS, "depth.md", "simulacrum.md: no route"),
            (REFS_REL / GREATNESS, "## Run the loop", "## Hope", "steps"),
            (REFS_REL / GREATNESS, "KILL  ", "NOTE  ", "study page fields"),
            (REFS_REL / GREATNESS, "```text", "```", "study page fields"),
            (REFS_REL / GREATNESS, "(simulacrum.md)", "(depth.md)", "no route on"),
        ]
        for rel, old, new, error in breaks:
            with self.subTest(doc=rel.name, old=old), tempfile.TemporaryDirectory() as tmp:
                root = Path(tmp)
                (root / REFS_REL).mkdir(parents=True)
                for doc in docs:
                    (root / doc).write_bytes((REPO_ROOT / doc).read_bytes())
                validate_greatness_loop(root)
                text = (root / rel).read_text(encoding="utf-8")
                self.assertIn(old, text)
                (root / rel).write_text(text.replace(old, new), encoding="utf-8")
                with self.assertRaisesRegex(ValueError, error):
                    validate_greatness_loop(root)

    def test_validators_are_able_to_fail(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "skills/dream/references").mkdir(parents=True)
            (root / "skills/dream/agents").mkdir(parents=True)
            (root / "skills/dream/assets").mkdir(parents=True)
            (root / "skills/dream/assets/eye.svg").write_text("<svg/>\n", encoding="utf-8")
            (root / OPENAI_YAML_REL).write_text('interface:\n  icon_large: "./assets/eye.svg"\n', encoding="utf-8")
            ref = root / "skills/dream/references/alpha.md"
            ref.write_text("# Alpha Guide\n\n" + ("Concrete craft rule. " * 8) + "\n\n## Detail\n\nBody.\n", encoding="utf-8")
            skill = root / SKILL_REL
            skill.write_text("---\nname: dream\ndescription: Test skill\nlicense: MIT\n---\n\nSee [alpha](references/alpha.md#detail).\n", encoding="utf-8")
            readme = root / "README.md"
            readme.write_text(
                "One reference guides live here.\n\n| reference | what it covers |\n| --- | --- |\n"
                "| [`alpha.md`](skills/dream/references/alpha.md) | Alpha guide. |\n",
                encoding="utf-8",
            )
            refs = tracked_references(root)
            validate_frontmatter_and_metadata(root)
            validate_markdown_links(root, [skill, *refs])
            validate_readme_references(root, refs)
            validate_text_hygiene([readme, skill, ref])
            validate_no_project_leaks([readme, skill, ref])
            validate_structure_and_budgets(skill, refs)

            skill.write_text("---\nname: wrong\ndescription: Test\nlicense: MIT\n---\n\nBody.\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "unexpected skill name"):
                validate_frontmatter_and_metadata(root)

            skill.write_text("---\nname: dream\ndescription: Test\nlicense: MIT\n---\n\n[bad](references/missing.md)\n", encoding="utf-8")
            (root / "skills/dream/assets/eye.svg").unlink()
            with self.assertRaisesRegex(ValueError, "missing icon asset"):
                validate_frontmatter_and_metadata(root)
            (root / "skills/dream/assets/eye.svg").write_text("<svg/>\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "broken link"):
                validate_markdown_links(root, [skill, *refs])

            skill.write_text("---\nname: dream\ndescription: Test\nlicense: MIT\n---\n\n[bad](references/alpha.md#nope)\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "broken anchor"):
                validate_markdown_links(root, [skill, *refs])

            readme.write_text("Two reference guides live here.\n\n| [`alpha.md`](skills/dream/references/alpha.md) | Alpha. |\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "reference guides"):
                validate_readme_references(root, refs)

            readme.write_text("One reference guides live here.\n\n| [`beta.md`](skills/dream/references/beta.md) | Beta. |\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "!= tracked"):
                validate_readme_references(root, refs)

            ref.write_bytes(b"# Alpha\r\n\r\nBody text with CRLF.\r\n")
            with self.assertRaisesRegex(ValueError, "CRLF"):
                validate_text_hygiene([ref])

            ref.write_bytes(b"# Alpha\n\nNo trailing newline")
            with self.assertRaisesRegex(ValueError, "trailing newline"):
                validate_text_hygiene([ref])

            ref.write_text("# Alpha\n\nBell\x07char.\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "control char"):
                validate_text_hygiene([ref])

            ref.write_text("# Alpha\n\nMentions Zendo inside.\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "leaked project name"):
                validate_no_project_leaks([ref])

            ref.write_text("No H1 header\n\n" + ("Concrete craft rule. " * 8) + "\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "must start with"):
                validate_structure_and_budgets(skill, refs)

            ref.write_text("# Alpha\n\n" + ("x" * (REF_MAX_BYTES + 10)) + "\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "outside"):
                validate_structure_and_budgets(skill, refs)

            ref.write_text("# Alpha\n\n" + ("Concrete craft rule. " * 8) + "\n", encoding="utf-8")
            skill.write_text("---\nname: dream\ndescription: Test\nlicense: MIT\n---\n\n" + ("x" * SKILL_MAX_BYTES) + "\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "SKILL.md too large"):
                validate_structure_and_budgets(skill, refs)


if __name__ == "__main__":
    unittest.main()
