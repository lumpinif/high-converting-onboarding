# One AI prompt, two onboarding flows

[Open Kissa](https://lumpinif.github.io/high-converting-onboarding/) · [Watch the comparison](https://github.com/lumpinif/high-converting-onboarding/releases/download/v1.2.0/Onboarding.mp4) · [Download the offline demo](https://github.com/lumpinif/high-converting-onboarding/releases/download/v1.3.0/Kissa.html)

[中文版](https://lumpinif.github.io/high-converting-onboarding/?lang=zh) · [中文视频](https://github.com/lumpinif/high-converting-onboarding/releases/download/v1.3.0/Onboarding-zh.mp4) · [中文离线版](https://github.com/lumpinif/high-converting-onboarding/releases/download/v1.3.0/Kissa-zh.html)

The Mandarin edition uses Fish Audio S3 Pro with 梓轩 (Zixuan). It localizes the same designs and includes an [adapted prompt](brief.zh-CN.md). Switch languages before starting a run. Changing languages reloads the demo.

Open **Full prompt** to read or copy the exact brief. The short request shown in the video and on the collapsed card summarizes it.

Try the default path in both windows. On a phone, switch versions at the top. Each side keeps its place until you restart it or reload the page. Pick **Ocha** once, then order coffee. When the words disappear, try saying the order before you reveal it.

| Moment | Without skill | With skill |
|---|---|---|
| First screen | Check your level and interests. Defaults are ready. | Read or hear the order immediately. Change the defaults above the cup. |
| First exercise | Supply the missing noun. | Choose a complete reply. |
| Tea instead of coffee | See the tea, hear the coffee order, and retry. | See the tea, read a hint, and retry. |
| After the right answer | Save a daily goal and see the next lesson. | Say the phrase without hints, reveal it, then choose or skip a goal. |

The default path takes four clicks to reach the plan without the skill and five with it, excluding the wrong answer in the film. The skill moves practice earlier and asks for one extra retrieval attempt. That trade-off may help a novice. An experienced traveler may prefer the shorter route. Neither flow tests spoken pronunciation.

## Why the words disappear at 0:17

Picking the right line from a menu and saying it to a barista are different tasks. In the second window you can try the latter privately, then check the answer. Kissa cannot tell if you spoke. A tap on **Show answer** records nothing about your ability.

In a [foreign vocabulary study](https://pubmed.ncbi.nlm.nih.gov/18276894/), repeated retrieval after a correct response helped students recall words later. In [experiments with prose](https://pubmed.ncbi.nlm.nih.gov/16507066/), restudying helped more on a five-minute test, while retrieval helped more after two days or a week. Neither study tested a single prompt in onboarding.

## How to test it

To isolate this idea, keep the rest of the lesson identical. Randomly show either the phrase again or the same short opportunity to recall it. Two days later, ask both groups to order a coffee without a word bank. Use the same scoring rule and follow-up invitation for both. Report who came back, who could do it, and who left during onboarding. Missing follow-ups leave real ability unknown.

## How the comparison was made

We fixed the [product brief](brief.md) in commit `9a3dbc7`. Two fresh agents using the same inherited model received the same request with no parent chat. Only one received [the released skill](../skills/high-converting-onboarding/SKILL.md). They independently designed the [baseline](without.md) and [skill](with.md) storyboards. Neither saw the other answer. The files preserve the proposals with Markdown spacing normalized.

One implementation uses the same controls, typography, original 3D models and Japanese recording for both. We shortened labels, dropped an unverified time promise, added Japanese script beside the pronunciation guide and replaced the illustrated café with the same cup in both windows. We retained the proposed order, defaults, answer formats and next steps. The layouts adapt from mobile to a two-window desktop comparison.

The film opens with a condensed illustration of the builder’s prompt. The two app windows use real browser interactions. We sampled the browser’s transitions, edited timing and added pointers, magnification and sound. The synthetic English narrator is Ethan from Fish Audio S3 Pro. [Audio credits](https://github.com/lumpinif/high-converting-onboarding/releases/download/v1.2.0/Credits.txt) include the score, café ambience and effects. An [earlier fixed view](https://github.com/lumpinif/high-converting-onboarding/releases/download/v1.1.0/Kissa-clean.mp4) omits narration and magnification.

Both versions play the same [Japanese coffee order](audio/coffee-please.mp3), generated with Fish Audio S3 Pro using the Japanese voice 陽菜 (Hina). Tap the speaker next to *Kōhī o kudasai* to hear コーヒーをください。 The recording is embedded in the HTML and works offline. Replaying starts the line over. If playback fails, the lesson shows the pronunciation in syllables. No API requests, microphone access, login or voice installation are needed.

This is one pair of design outputs. The differences can reflect model variability and implementation choices. To test a product effect, assign first-time learners before entry and give each the same independent follow-up task. Keep the prompt, scoring, time window and access to hints consistent. Compare success per assigned learner, completion time, early exits and later practice.

## Run locally

From this directory with Node.js and npm installed, run the following commands.

```sh
npm ci
npm run build
```

Open `dist/kissa.html` directly. The default build uses a neutral desktop. To embed your own WebP background, set the `DESKTOP` environment variable to its file path before building. This creates `dist/kissa-desktop.html`. For a dark image, also set `DESKTOP_TONE=dark` to improve label contrast. The film and hosted demo use the marigold still life from Felix’s wallpaper collection. The wallpaper is separate from the MIT-licensed project code.

The checked-in cup images were rendered from [cups.py](art/cups.py) with Blender 5.3. Rebuilding the app does not require Blender. The shared UI uses [Fluid Functionalism](https://www.fluidfunctionalism.com/) registry components with local import paths and CSS. See [the upstream license](ui/LICENSE). The generated HTML includes notices for bundled libraries and Inter.
