[![Dream. A diver in scarlet stands above a sea of stars.](assets/dream.jpg)](https://cruecialcode.github.io/dream/)

# Dream

Dream is an open-source skill for teaching an AI agent what exceptional work looks like in a field. It studies the choices great practitioners make and gives you a way to test those choices on your own work.

[Take the dive](https://cruecialcode.github.io/dream/) · [Try it in chat](https://cruecialcode.github.io/dream/#recipe) · [Read the skill](skills/dream/SKILL.md)

```sh
npx skills add CruecialCode/dream
```

Run that in your project folder. Choose your agents, then type `$dream` in Codex or `/dream` in Claude Code. You can also [download the skill](https://github.com/CruecialCode/dream/releases/latest/download/dream.zip) and put the `dream` folder in `.agents/skills/` or `.claude/skills/`.

## What would you fight to keep?

[Jimmy Chin describes placing a person in a landscape to give it scale.](https://www.commarts.com/features/jimmy-chin) We tried that underwater.

[<img src="assets/film/medusa.webp" alt="A diver beside a giant jellyfish" width="49%">](https://cruecialcode.github.io/dream/#film)
[<img src="assets/film/vanish.webp" alt="The same jellyfish without the diver" width="49%">](https://cruecialcode.github.io/dream/#film)

Take the diver away. The jellyfish fills just as much of the frame. Could it fit in your hand?

Now try it again.

[<img src="assets/film/abyss.webp" alt="The diver and a sea dragon meet each other’s gaze" width="49%">](https://cruecialcode.github.io/dream/#film)
[<img src="assets/film/alone.webp" alt="Tiny fish swim around the dragon. The diver is gone." width="49%">](https://cruecialcode.github.io/dream/#film)

The fish still tell you the dragon is enormous. So why keep her?

> What the test missed is the look between them. Her chin tips up toward that amber eye. Suddenly I’m waiting to see which of them moves first.

That came from a [fresh Codex session with Dream and six frames](https://cruecialcode.github.io/dream/#film). A useful test should tell you where it stops working.

## Give it a close call

Attach your work. If you have an earlier version, a rejected alternative or a reason someone fought for a detail, include it.

> $dream What would make the best people in this field wish they’d made it? Show me where my draft falls short. Give the strongest alternative a real try. What would you change, what would you defend, and how could I tell if you’re right?

| Your decision | Try it |
| --- | --- |
| Which ending earns a reread? | [Move a phone from a coat to a house.](https://cruecialcode.github.io/dream/#writing) Then change the assignment to making a room feel empty. |
| Which slowdown costs more? | [Move a five-second stall through a queue.](https://cruecialcode.github.io/dream/#queue) The last person always gets in at 75 seconds. |
| Which fix actually works? | [Run two repairs to a Rust program.](examples/compiler.md) Both compile. Only one prints what was asked for. |
| Will a beginner get this recipe right? | [Try the walnut test.](https://cruecialcode.github.io/dream/#recipe) Stop reading at the first moment you can act. |
| Which one would **I** pick? | [Show it decisions you’ve made.](https://cruecialcode.github.io/dream/#taste) Hold back one choice and see if it can predict it. |

## Does Dream help?

We gave two fresh sessions the same story and two editorial assignments. Only one had Dream. Both picked the same endings. The difference was how they proposed testing them. [Read both replies before revealing which was which.](examples/story.md)

That’s one comparison with one model reviewer. We’d love a case where you got a beautifully reasoned answer and still made a different choice. [Share the alternatives and the detail Dream missed.](https://github.com/CruecialCode/dream/issues/new) Only post work you can make public.

[MIT](LICENSE) · [Film, sources and site credits](assets/credits.md)
