# One coffee, two first runs

[Open Kissa](https://lumpinif.github.io/high-converting-onboarding/) · [Watch the comparison](https://github.com/lumpinif/high-converting-onboarding/releases/download/v1.1.0/Kissa.mp4) · [Download the offline demo](https://github.com/lumpinif/high-converting-onboarding/releases/download/v1.1.0/Kissa.html)

Try the default path in both windows. On a phone, switch versions at the top. Each side keeps its place until you restart it or reload the page. Pick **Ocha** once, then order coffee. When the words disappear, try saying the order before you reveal it.

| Moment | Without skill | With skill |
|---|---|---|
| First screen | Check your level and interests. Defaults are ready. | Read or hear the order immediately. Change the defaults above the cup. |
| First exercise | Supply the missing noun. | Choose a complete reply. |
| Tea instead of coffee | See the tea, hear the coffee phrase if local audio is available, and retry. | See the tea, read a hint, and retry. |
| After the right answer | Save a daily goal and see the next lesson. | Say the phrase without hints, reveal it, then choose or skip a goal. |

The default path takes four clicks to reach the plan without the skill and five with it, excluding the wrong answer in the film. The skill moves practice earlier and asks for one extra retrieval attempt. That trade-off may help a novice. An experienced traveler may prefer the shorter route. Neither flow tests spoken pronunciation.

## How the comparison was made

We fixed the [product brief](brief.md) in commit `9a3dbc7`. Two fresh agents using the same inherited model received the same request with no parent chat. Only one received [the released skill](../skills/high-converting-onboarding/SKILL.md). They independently designed the [baseline](without.md) and [skill](with.md) storyboards. Neither saw the other answer. The files preserve the proposals with Markdown spacing normalized.

One implementation uses the same controls, typography, original 3D models and device audio for both. We shortened labels, dropped an unverified time promise, added Japanese script beside the pronunciation guide and replaced the illustrated café with the same cup in both windows. We retained the proposed order, defaults, answer formats and next steps. The layouts adapt from mobile to a two-window desktop comparison.

The film uses real browser interactions. We sampled the browser's transitions, edited timing, and added pointers, magnification and original sound cues. [The fixed view](https://github.com/lumpinif/high-converting-onboarding/releases/download/v1.1.0/Kissa-clean.mp4) omits magnification. The recording has no narration. In the demo, playback uses a Japanese voice on the device when available. Otherwise the app shows a pronunciation guide. No microphone, login, analytics or notification permission is needed.

This is one pair of design outputs. The differences can reflect model variability and implementation choices. To test a product effect, assign first-time learners before entry and give each the same independent follow-up task. Keep the prompt, scoring, time window and access to hints consistent. Compare success per assigned learner, completion time, early exits and later practice.

## Run locally

From this directory with Node.js and npm installed, run the following commands.

```sh
npm ci
npm run build
```

Open `dist/kissa.html` directly. The default build uses a neutral desktop. To embed your own WebP background, set the `DESKTOP` environment variable to its file path before building. This creates `dist/kissa-desktop.html`. The film and hosted demo use Felix's BarClock desktop. The wallpaper is separate from the MIT-licensed project code.

The checked-in cup images were rendered from [cups.py](art/cups.py) with Blender 5.3. Rebuilding the app does not require Blender. The shared UI uses [Fluid Functionalism](https://www.fluidfunctionalism.com/) registry components with local import paths and CSS. See [the upstream license](ui/LICENSE). The generated HTML includes notices for bundled libraries and Inter.
