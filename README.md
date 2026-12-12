[![Judge. Give your agent better taste.](assets/judge.jpg)](https://cruecialcode.github.io/judge/)

# Judge

**Judge** is an AI skill that studies the best work in a field and turns what sets it apart into a test you can run on yours. What would a great editor, engineer or barista catch that a score out of ten would miss?

[Try the interactive examples](https://cruecialcode.github.io/judge/) · [Copy into any chat](https://cruecialcode.github.io/judge/#recipe) · [Read the skill](skills/judge/SKILL.md)

```sh
npx skills add CruecialCode/judge
```

Run this in your project folder and choose your agents. Type `$judge` in Codex or `/judge` in Claude Code. You can also [download the skill](https://github.com/CruecialCode/judge/releases/latest/download/judge.zip) and put the `judge` folder in `.agents/skills/` or `.claude/skills/`.

## Which two words would you fight for?

Here’s a whole story. It’s called *After the funeral*.

> I rang Dad’s mobile to hear his voice. Somewhere in my coat, his phone started ringing.

Move the phone to *the house*. The sentence still reads well. The surprise survives.

**My coat. His phone.** His things have started changing hands. The pronouns haven’t caught up.

When [Philip Hensher explained why Kelly Doran’s *FYI* won a prize for fiction in 25 words](https://www.bathspa.ac.uk/news-and-events/news/2017/novel-in-25-words-winner-announced/), he pointed to the glimpse of two lives in its last few words.

That gave us a test. **Read it again knowing the ending. Which detail still changes what you understand?**

We gave a fresh agent the story and Judge. It picked the same two words and showed us something we’d missed.

> And now, when I go back to the first sentence, I can picture the narrator already carrying both ends of the call.

[Read the exchange](examples/story.md) · [Run it yourself](https://cruecialcode.github.io/judge/#story)

## Try a close call

[Copy this example with Judge](https://cruecialcode.github.io/judge/#recipe) and paste it into your usual chat.

> I’m editing a cookbook for first time bakers. The ingredients list says “60 g chopped walnuts.” Which line should we print? Give me a test I could use on the next recipe too. Keep the answer under 150 words.
>
> A. Fold in the walnuts, reserving half for the topping.
>
> B. Set aside half the walnuts for the topping. Fold the rest into the batter.

<details>
<summary>See one agent’s actual answer with Judge</summary>

A fresh Codex agent read [the skill](skills/judge/SKILL.md) and the brief above. Here’s its entire reply, unedited.

> Print **B**. A baker following A as they read could fold in all 60 g before reaching “reserving half.” B puts 30 g safely aside before any walnuts go into the batter.
>
> **Test for the next recipe:** Reveal one instruction at a time, stopping as soon as you have enough information to act. Do what it says, then read on. If a later phrase makes you wish you could take something back out of the bowl, move that phrase earlier.

The part worth keeping is the stopping point. A check for clarity at the end of the sentence would let A through. This is a paper test. We haven’t watched bakers use either version.

</details>

## Bring your own work

Attach a draft. If you have an earlier version and someone’s reason for changing it, include those too.

> $judge Find great work that had to solve the same problem as this draft. What did its makers notice that a good reviewer might miss? Show me one change you’d make, one thing you’d fight to keep and how I could tell if you were right.

| You’re deciding | Start here |
| --- | --- |
| Which photograph belongs on a cover? | [Make the diver bigger.](https://cruecialcode.github.io/judge/#photography) What happens to the dive? Now change the assignment to a portrait. |
| Which slowdown should we fix? | [Move a stall through a queue.](https://cruecialcode.github.io/judge/#queue) The last ticket always scans at 75 seconds. How much time did everyone lose? |
| Which compiler error helps a beginner? | [Run the two fixes.](examples/compiler.md) Both compile. Only one leaves the program doing what the programmer asked. |
| Which coffee should we serve? | We sell flat whites with a sweet bun. Design a blind tasting for ten regulars. What would a score of eight out of ten actually mean? |
| Which one would **I** pick? | Here are three edits I kept and the alternatives I passed over. Predict what I’ll put back in a fourth draft. I’ve already made the choice. |

## Whose taste?

A jury’s pick, a crowd favorite and the thing you’d hang in your kitchen can be three different pictures. Say which decision you’re making.

For personal taste, a purchase or a bookmark is a clue. A choice between known alternatives tells you more. Keep one decision back, ask Judge to predict it and compare with an unaided guess. A sharp explanation can still be a bad prediction.

Judge has no fixed scorecard. The whole method lives in [one short file](skills/judge/SKILL.md). Your agent brings its own research tools and ability to inspect the work. Give it the material it can’t reach.

## Help improve Judge

The most useful contribution is a close call it got wrong. [Bring the alternatives](https://github.com/CruecialCode/judge/issues/new), your choice and the detail it missed. Only share material you can publish.

[MIT](LICENSE) · [Site credits](assets/credits.md)
