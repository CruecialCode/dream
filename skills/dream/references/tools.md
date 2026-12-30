# Get to a real proof

Name the decision you cannot make with the evidence at hand. Choose the tool that exposes it. Use the project's own editor, instruments and integrations where they work. A paper mock-up can settle a fold. A spreadsheet can kill an unaffordable offer before anyone designs the carton.

If a missing capability matters, set it up within the user's permissions. Choose the official distribution, check compatibility and prefer a reversible, project-local install. Explain the benefit and get permission before new costs, accounts, elevated access, changes outside the agreed scope or sending private material off-device. Never ask someone to paste credentials into a chat. Keep going on independent work.

**Prove the operation.** Check access from the agent's actual environment. Open a sample of the real input, produce a small output and inspect it in the destination. If the host needs a restart, say which connection is missing and what can already be done. A version number proves very little.

| Decision | Useful first proof |
| --- | --- |
| Will the painting survive a paperback cover? | Use [Krita](https://krita.org/en/download/) or the native editor to soft-proof with the printer's profile. Print the actual size, including the spine and trim. Compare under ordinary light. |
| Does the part fit? | Model the joint in [FreeCAD](https://www.freecad.org/downloads.php) or [Blender](https://www.blender.org/download/). Verify units against a physical dimension. Make a small test piece. |
| Did the performance get better? | In [Audacity](https://www.audacityteam.org/download/) or the session editor, match playback level and switch between takes without watching the waveform. Check the voice with the backing restored. |
| Did the edit lose the reaction? | Decode the original with [FFmpeg](https://ffmpeg.org/download.html). Play the cut, then examine the handoff frame by frame with the audio on its own clock. |
| Can one person deliver the service? | Simulate a complete shift with actual prices, stock increments, setup and cleanup. Include the slow customer, the return and the sale you should refuse. Then rehearse it. |
| Does an interface work? | Use the target device and the project's test tools. Check the receiving end and the next visit. Keep simulation and observed use distinct. |

For example, to compare two locally owned clips on a Mac with Homebrew, install FFmpeg if missing with `brew install ffmpeg`. In a fresh folder, check the streams and make a silent side-by-side proof from two synchronized exports of equal height.

```sh
ffprobe -v error -show_entries stream=codec_type,width,height,time_base -of json left.mov
ffprobe -v error -show_entries stream=codec_type,width,height,time_base -of json right.mov
ffmpeg -n -v error -i left.mov -i right.mov -filter_complex 'hstack=inputs=2:shortest=1' -an pair.mp4
```

Line up the event you mean to judge first. The proof ends with the shorter clip. Watch both originals with sound and through their endings before deciding.

## What can this study decide?

Start where the work has to live. For a theatre projection, take the actual view from the back row, with the real scenery, light and sightlines. Record the approach and stop just before the cue. Keep that opening for every attempt. Try the movement on plain cloth, then restore the print the audience will see. The first trial can tell you which figure moved. Only the second can tell you whether the pattern swallows the gesture.

When a take earns one moment, keep it and branch there. Try a different material, then run the exit. Go back to the quiet opening to judge the entrance. Show the join. A vote for the way the cloth fell says nothing about the way it rose.

Give the elaborate tool a simple rival. Mark a few positions by hand and compare both versions on the frames in between, with the camera fixed. Then try another performance. If the simple version follows the hand better, spend the next hour on the fold it missed.

Before running a probe, prototype or comparison, write down the observable result that would kill your favorite option. A test that cannot fail only confirms what you already hoped. Keep at least one held-out case, real constraint or fresh critic outside the loop that built the candidate so the work cannot tune itself to the test.

## When you know which one is yours

For two comparable exports, make a private copy of each, hide their origins and let someone else randomize the order. Give the critic the situation and one question. “Which ending makes you listen for footsteps?” is easier to answer than “Is it better?” Record the answer before revealing the labels. Repeat in the other order with a fresh listener.

If you already have [Yoink’s comparison tool](https://github.com/CruecialCode/yoink-skills/tree/main/skills/yoink-test), it can prepare the pair locally. Run these from the `yoink-test` folder with Node 22+. Substitute two same-format exports and an unused destination. The first command copies the files unchanged. Check the content and embedded metadata yourself. Keep the key private. Share only the contents of `round/view/` with an authorized reviewer. Save their decision to `verdict.txt` before running the second command.

```sh
node scripts/blind.mjs prepare left.wav right.wav round
node scripts/blind.mjs reveal round verdict.txt
```

The tool calls the first input the reference. Either can win a preference test. If the question is whether a person learned something, give them a new task instead.
