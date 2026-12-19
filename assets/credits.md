# The descent

The film runs for 509 frames at 24 frames per second. The two five-second loops on the high board let the viewer compare the wide shot and the portrait before the dive begins. The continuous cut starts with the wide shot.

[Watch the film](https://cruecialcode.github.io/dream/assets/film/descent.mp4) · [See what Dream picked](https://cruecialcode.github.io/dream/#film)

## Where the tests came from

- **Framing.** In [Communication Arts](https://www.commarts.com/features/jimmy-chin), Jimmy Chin explains how a person in a landscape gives it scale and context. In [Outside](https://www.outsideonline.com/outdoor-gear/tools/jimmy-chins-9-tips-adventure-photography/?scope=anon), he discusses changing the size of that person depending on the subject. The underwater comparisons are our own.
- **Fiction.** [Philip Hensher’s remarks on Kelly Doran’s *FYI*](https://www.bathspa.ac.uk/news-and-events/news/2017/novel-in-25-words-winner-announced/) inspired our second-reading test. *After the funeral* was written for this project.
- **Systems.** The ticket line is a worked example of [total time in a queue](https://web.mit.edu/1.041/spring2023/lectures/L3-cumulative-diagram-2023sp-v1.1.pdf#page=6). Each extra second counts once for each person it delays.

The film and fiction replies are recorded examples from [Dream 2](https://github.com/CruecialCode/dream/tree/v2.0.0). The README banner uses the opening of the same film. The page performs the queue arithmetic and builds the crop comparison locally.

## New experiments

[After class](../examples/after-class/) reuses the [four-case model](https://github.com/CruecialCode/yoink-skills/tree/main/proof/sana) of Sana Learn’s public help articles. The ferry and notice are fictional. [A little dirt](../examples/market/) uses an invented market budget and original illustrations. Its costs are assumptions for the trial.

## Production

The diver, architecture and creatures were made for Dream with generative tools. The production used Google’s Nano Banana models for stills, Absurd for visual development and shot continuity, and Seedance 2.5 through Higgsfield for motion. The edit combines those takes with tracked compositing, an original Lyria score and synthesized water sounds.

The [scroll player](../src/dive.js) maps a reader’s position to video frames, holding on the decisions. The [live layer](../src/sea.js) uses Three.js for the ripples and drifting particles, and Lettra for the frame counter. Reduced motion uses stills. The examples and the skill work without a graphics processor.

The page is static. Only the live layer needs a build when you edit it. From the repository root, run

```sh
npm install --no-save --no-package-lock three@0.187.0 lettra@0.3.0 esbuild@0.28.2
npx esbuild src/sea.js --bundle --format=esm --target=es2022 --minify --outfile=assets/sea.bundle.js
```

[Geist](geist-OFL.txt) and [Newsreader](newsreader-OFL.txt) are served locally under the SIL Open Font License. [Three.js](three-MIT.txt) and [Lettra](lettra-MIT.txt) use the MIT License.

[Back to Dream](../README.md)
