# Does Dream help?

[Make your own call before reading ours.](https://cruecialcode.github.io/dream/lab/) Each pair comes from one builder. Open the records they used, choose A, B or a tie, then compare the reviews in both orders.

**At minute ten the volunteer has two jobs.** A great [bike night](cases/repair.json) gets a beginner out of the repair queue and learning on a loose wheel. Astra with Dream starts the volunteer’s class at the exact moment they have to assign appointments. Both critics picked the unaided version, which staggered the work. On a busy night, arrivals could go ungreeted.

That is the kind of mistake worth finding before adding more advice to the skill.

## December 18, 2026

Wins and losses are for the new skill. “Same model” means a fresh call to the model that wrote both answers. The same answer pairs go to both critics, except for previous-release comparisons, which go only to the other model. A win takes the same pick in both orders.

| Task set | Compared with | Critic | Wins | Losses | Ties | Unstable |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| Development | Unaided | Other model | 6 | 1 | 0 | 1 |
| Development | Unaided | Same model | 7 | 1 | 0 | 0 |
| Development | Dream 2 | Other model | 6 | 1 | 0 | 1 |
| Fresh | Unaided | Other model | 3 | 0 | 0 | 1 |
| Fresh | Unaided | Same model | 2 | 0 | 0 | 2 |

We iterated on [a market](cases/soil.json), [a painting](cases/night.json), [bike night](cases/repair.json) and [a receipt](cases/receipt.json). Early versions could rush into an attractive analogy before checking what a shop could actually deliver. The final version asks how the work operates on a busy day before seeking inspiration. We cut the expectation of a cross-field analogy on every task.

After freezing the guide, a new writer with no access to it supplied [a laundromat](cases/d1.json) and [a poem on glass](cases/d2.json). Two fresh briefs mean four distinct pairs of answers. Of the 32 answers in this archive across all arms, 14 ran past 300 words by whitespace count, including formatting. We retained them all.

On bike night both critics preferred the unguided Astra proposal and the guided Gemini proposal. It’s tempting to write a special rule for Astra. On the laundromat, the split followed the *critic*. Gemini preferred both guided answers. Astra couldn’t repeat its decision on either pair when the labels swapped. We’d want to see a pattern hold across new tasks before changing what a model gets.

## December 24, 2026: a calmer screen that lost its tools

Two redesigns of one product came back calm and shallow on the same evening. The people who used it for hours said the depth had been thrown away. The guide told builders to keep what the user had asked them to protect and reopen everything else, so whatever nobody had thought to name was fair game.

[The photo culling desk](cases/darkroom-desk.json) repeats that miss with a fictional screen of 45 abilities and an owner who wants people to exhale. Four fresh agents answered it, two with the released guide and two with the change. A fifth, who saw neither guide nor labels, marked every ability kept, hidden or gone.

| Guide | Kept | Hidden | Gone | Asked the owner first |
| --- | ---: | ---: | ---: | --- |
| Released | 38 | 7 | 0 | No |
| Released | 26 | 19 | 0 | No |
| Changed | 45 | 0 | 0 | Yes |
| Changed | 45 | 0 | 0 | Yes |

Nothing was deleted outright. It was moved to where only someone who already knew would look, which is how a loss passes review. This is one development brief, one model and one judge, run through coding agents instead of the adapter below. It shows the miss and the repair. It says nothing yet about a brief we haven't seen.

## Read one in both directions

Astra with Dream proposed these six panes for the path from a glassworks to a ferry. Read down as you walk home and up on your way in.

```text
AT THE WORKS
I COUNT THE DAY
SEED BY SEED
ROUND AND ROUND
I TURN MY GLASS
AT SUPPER
```

The “seeds” are bubbles in glass. The worker takes the day’s habit home. Read it the other way and last night’s supper follows them to work. The longest line fits the 16-character limit. You can check the length at a desk. You’d have to walk past the panes to find out whether the poem lands at that speed.

Try the [market kit](../examples/market/) for a proof you can print. The sign and measuring cards are an edited design using the full fictional terms. They go beyond either model’s short answer. The [darkroom](../examples/darkroom/) shows a separate handoff from a development draft of Yoink.

## Would they open the same records again?

On each fresh brief, Astra and Gemini agreed on which four records to open, with and without Dream. We asked each to pick again with the list reversed, then again with the original order. All 16 repeat selections matched their original sets. Two briefs tell us little about searching a real archive. We didn’t ask for new answers or votes.

Run `python3 lab/order.py` to check the [saved selections](order.json) offline. To repeat a trial, copy its full hash from that output, configure the adapter below, create `lab/runs/` and run `python3 lab/order.py --trial HASH --adapter lab/compatible.py --out lab/runs/order.json`. This sends the brief, titles and any skill instructions to that provider twice.

## What the models saw

We used `gpt-6.3-astra` and `gemini-4-carbon` as both builders and critics, through a Chat Completions adapter. One delivery per model, brief and condition. Fresh calls, provider defaults, no shared conversation. The candidate gets the text of [SKILL.md](../skills/dream/SKILL.md). The previous release gets its own instructions and the unaided arm gets neither. No reference guides, browsing or tools are available in this exercise.

1. The builder gets the brief and seven titles. It chooses four. It then gets the brief and the four records in full. We ask for a response within 300 words and keep overruns visible.
2. A critic gets the brief, all records, the case-specific criteria, each answer and the titles its author opened. We hide the instructions and model identities. It must say what each answer missed, why it matters and what could change its mind. It can tie.
3. We randomize A and B, then ask again in a fresh call with the labels reversed. Only agreement on the same answer counts as a win. Two ties count as a tie. Any disagreement is **unstable**. One comparison takes two calls. The same answer may be judged twice and reused against another control.
4. Inspect the work. A critic preferring one flawed answer to another can still leave you with two failures. Check physical limits, timings, working code and source attributions directly. A model cannot tell you how a real customer will respond.

The scores measure critic preference on fictional briefs. Source choices and final answers both influence the call. They don’t measure skill discovery, live research, artistic execution, product parity or time saved. With four readings, a misleading title can sink an otherwise good answer. Even a clean sweep on two briefs would be very little evidence about the next one. No model-specific variant shipped.

## What did the answer cost?

Gemini’s total time on the laundromat brief was 46 seconds unaided and 26 with Dream. The poem went the other way, from 72 seconds to 185.

`python3 lab/report.py --timing` shows elapsed seconds and provider-reported tokens per trial. Each row counts the two successful builder calls once, including the adapter and network. A guided trial sends the guide once per call. Failed attempts and judging are excluded. Provider load can vary. Repeat the trial before claiming a speedup.

## Run a comparison

Use Python 3.10+ from this repository’s root. The [recorded answers and votes](results.json) are readable offline. The report checks case and trial hashes, selections, model IDs, review prompts, both label orders, votes and coverage. The archive includes both guides so you can reconstruct every prompt. For new runs, the report can check builder prompts if the guides are present under `skills/`. Hashes catch accidental changes. They don’t establish who ran a trial.

```sh
python3 -m unittest discover -s lab
python3 lab/report.py
python3 lab/report.py --models
python3 lab/order.py
python3 lab/report.py --case repair
```

For a live trial, choose a trusted endpoint and set `EVAL_API_URL` to the full Chat Completions URL, including the path. Use HTTPS or local loopback. Supply `EVAL_API_KEY` through your secret manager if required. Set `BUILDER` and `JUDGE` to model IDs the endpoint returns verbatim. The six calls below send the selected guide and fictional case material to that provider and may cost money. Keep private work out.

```sh
mkdir -p lab/runs
python3 lab/run.py trial repair lab/runs/plain.json \
  --model "$BUILDER" --adapter lab/compatible.py
python3 lab/run.py trial repair lab/runs/guided.json \
  --model "$BUILDER" --adapter lab/compatible.py --guide skills/dream/SKILL.md
python3 lab/run.py review repair lab/runs/review.json \
  lab/runs/plain.json lab/runs/guided.json --model "$JUDGE" --adapter lab/compatible.py
python3 lab/report.py lab/runs/plain.json lab/runs/guided.json lab/runs/review.json
```

Use new output names each time. Put the candidate second. Repeat with the released guide as the first arm and with the builder as another critic. Keep cross-model decisions separate from self-review. The adapter is replaceable. A trusted executable receives the model ID as its only argument and the prompt on stdin. Return JSON with `model`, `text` and optional `usage`. A failed or incomplete call leaves no completed trial. Log it separately and retry the missing comparison without discarding unfavorable answers.

## How to retire an instruction

Start with an actual miss. Reproduce it without the skill. If missing access, an ambiguous request or a broken tool explains it, fix that first. Write a case with a credible wrong answer and an observable consequence. Decide what would count as a regression before looking at outputs. Keep some entire tasks away from the author of the change.

Try deleting the line first. Use the same tasks, settings and tools. Include a case where the right answer is to do less. Review both orders. Inspect the worst loss, a tie and a win. Repeat close or costly decisions on fresh runs. Keep the shorter version if the difference disappears. Add a model-specific note only when the same failure repeats across tasks on that model, the note fixes it and separate trials show it harms another model.

Then leave the packet. Test a real request from a clean installation, include a close request that should bypass the skill and inspect what ships. Measure time to a useful result alongside the final outcome. Check that another person can use it without the conversation. Turn any consequential miss into a new regression case. Once you’ve changed the guide in response to a case, label it development data forever.

Keep this lab outside the installed skill.

[OpenAI on evaluating skills](https://developers.openai.com/blog/eval-skills/) · [Agent Skills evaluation guide](https://agentskills.io/skill-creation/evaluating-skills) · [Anthropic on agent evaluations](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) · [Position and self-preference bias](https://arxiv.org/abs/2306.05685)
