# dream

When you ask an agent to make something great, it usually takes the first obvious version of your brief and polishes it. The result looks neat and checks every box while missing the decision that would actually make someone care.

**Dream is my answer.** It is an open-source agent skill for discovering what would make something exceptional and creating, improving, or judging it, in any field from a painting to a whole business. Everything starts from one question: what could a perfect version of the brief still miss?

**The skill is built around competing directions, not one polished draft.** It learns how the subject works before reaching for inspiration, keeps hard constraints while reopening everything else, tests competing options under the same limits, and carries the strongest one into the finished work. This repository holds the skill, its reference guides, the [lab](lab/), and the [project site](https://cruecialcode.github.io/dream/).

**This repository is being continuously maintained.** Changes to the skill and its reference guides are tested and pruned through blind comparisons in the lab.

## install

Install with the skills CLI:

```sh
npx skills add CruecialCode/dream
```

To install manually or offline, download the [latest release ZIP](https://github.com/CruecialCode/dream/releases/latest/download/dream.zip) and put its whole `dream` folder in `.agents/skills/` for Codex or `.claude/skills/` for Claude Code.

## get started

Two steps:

1. Install `dream` into your project using `npx skills add CruecialCode/dream` or the release ZIP.
2. Invoke `$dream` in Codex or `/dream` in Claude Code with a rough idea, a piece of work you are stuck on, or two very good options you cannot choose between.

Everything ships inside one skill folder, so there is nothing else to configure.

## usage

Start a task with `$dream` in Codex or `/dream` in Claude Code. Bring a rough idea, an in-progress piece you want to improve, or two strong options you cannot choose between, and state any real constraints that have to hold.

A run delivers in the form you ask for. It can end with finished work in the winning direction, a sharper revision of something you already built, or a concrete comparison between alternatives with a clear recommendation and a small test for what is still uncertain.

The main skill at [skills/dream/SKILL.md](skills/dream/SKILL.md) loads its reference guides when a problem calls for them. When a specific reference matters, it uses Yoink if available (or studies the reference directly) while preserving the original.

## the approach

Dream treats quality and direction as choices you can test, not guesswork:

1. Start with the person on the receiving end and follow them from start to finish, including what goes wrong on a busy day.
2. Learn how the subject actually works before reaching for inspiration. Keep real constraints and [everything people can already do](skills/dream/references/surface.md). Reopen the rest, including the form.
3. [Decompile greatness](skills/dream/references/greatness.md): trace what masters do back to who taught them, compile the cause into stages a model can run, and build the judge who would send back a fake. When a specific reference matters, use Yoink if available (or study it directly) and preserve the original.
4. Put an ambitious idea up against the best simple one. If the same idea works unchanged with another name on it, go further.
5. Take both far enough to experience the difference under the same hard limits, across the [whole experience](skills/dream/references/whole.md) including what someone else has to deliver.
6. Meet the work without its explanation, take away what is only busy, and remove the detail you credit to see if it was actually doing the work.
7. If a polished pass still feels wrong, take a [second look](skills/dream/references/second-look.md): find the assumption every option kept and change that first.
8. Deliver the strongest result in the form asked for, or make the alternatives tangible, make a call, show what tipped it, and give the smallest honest [way to test](skills/dream/references/tools.md) what remains uncertain.

## skill and references

The main skill lives at [skills/dream/SKILL.md](skills/dream/SKILL.md) and works alone. Eleven reference guides live beside it in `skills/dream/references/` and load automatically when a task calls for them.

| reference | what it covers |
| --- | --- |
| [`competition.md`](skills/dream/references/competition.md) | Folding a successful service into a larger product so a regular would switch: start with the rival's strongest design intact, find the behavior that pays for the business, and use the advantage only the host can offer. |
| [`depth.md`](skills/dream/references/depth.md) | Working through two good ideas that cannot both win. |
| [`greatness.md`](skills/dream/references/greatness.md) | Tracing masterful work to its causes, compiling them into staged production, directing by taking away, and building a tested judge for that exact field that can reject polished work. |
| [`judgment.md`](skills/dream/references/judgment.md) | Sorting out whose idea of great applies across taste, expert disagreement, and what a person's yes actually covered. |
| [`picture-first.md`](skills/dream/references/picture-first.md) | Seeing visual work finished from your own material before building, solving from the picture itself, and stopping when two fresh critics give the same mark. |
| [`product.md`](skills/dream/references/product.md) | Directing a screen around a real decision someone can make. |
| [`second-look.md`](skills/dream/references/second-look.md) | Diagnosing a polished version that still feels wrong by finding the assumption every option kept and changing it first. |
| [`simulacrum.md`](skills/dream/references/simulacrum.md) | Testing finished work blind against a panel of conflicting user personas (newcomer, daily regular, ambitious maker, perfectionist) tied to design principles, project goals and empirical research. |
| [`surface.md`](skills/dream/references/surface.md) | Making something simpler without losing anything a person could do: list the abilities first, take out words instead of functions, and let pictures be the controls. |
| [`tools.md`](skills/dream/references/tools.md) | Picking the smallest real tool or proof that settles a decision. |
| [`whole.md`](skills/dream/references/whole.md) | Following a choice's consequences across the whole experience, including what someone else has to deliver. |

## pairing with yoink

Dream works on its own, and it pairs directly with Yoink ([yoink-skills](https://github.com/CruecialCode/yoink-skills) for the portable skills, or [yoink](https://github.com/CruecialCode/yoink) for the development repository and workbench).

Yoink captures the observed reference and stops at a faithful baseline so you know what actually made the original work before you change it. Dream keeps three things separate: that faithful baseline untouched, the promises and abilities floor you committed to keep, and original Dream choices built on a separate copy. Never grading a Dream departure by likeness to Yoink stops you from accidentally breaking what worked or pulling an original direction back toward the copy.

## maintenance

This repository is being continuously maintained.

I maintain Dream through evidence rather than guesswork. The [lab](lab/) runs blind comparisons of builder answers with and without the skill, and you can judge pairs yourself on the [lab page](https://cruecialcode.github.io/dream/lab/). Before adding advice to the skill, I try deleting some first. See [lab/README.md](lab/README.md) for how the comparisons work, or visit the [project site](https://cruecialcode.github.io/dream/).

## license

[MIT](LICENSE)
