<a href="https://lumpinif.github.io/high-converting-onboarding/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="media/cover-dark.jpg">
    <img src="media/cover-light.jpg" width="100%" alt="High-Converting Onboarding — an AI skill for the first few minutes someone spends in your app.">
  </picture>
</a>

<p align="center">
  <a href="https://lumpinif.github.io/high-converting-onboarding/"><b>Try both designs</b></a>　 ·　 <a href="https://github.com/lumpinif/high-converting-onboarding/releases/download/v1.2.0/Onboarding.mp4">Watch in 29 seconds</a>　 ·　 <a href="skills/high-converting-onboarding/references/evidence.md">Research</a>　 ·　 <a href="README.zh-CN.md">中文</a>
</p>

**Could someone finish your onboarding and still be stuck?** A learner can tap the right answer in a lesson and freeze at the café.

High-Converting Onboarding gives your AI coding assistant a short set of design instructions. Give it a product idea, screenshots or an existing flow. It can decide what to ask first, write the buttons and error messages, and show you how to check whether the person can do the task on their own.

## Try it in your project

With [Node.js](https://nodejs.org/) installed, open a terminal in your project folder. Run this command and select your coding assistant.

```sh
npx skills add lumpinif/high-converting-onboarding
```

Start a new chat in that project. Try this prompt with your own app and task.

```text
Use $high-converting-onboarding to design the first session of my Japanese
learning app. A beginner wants to order coffee in Tokyo. Show each screen,
the buttons, and what happens if they get the order wrong.
```

No terminal? [Download the skill](https://github.com/lumpinif/high-converting-onboarding/releases/download/v1.2.0/high-converting-onboarding.zip), unzip it and attach [SKILL.md](skills/high-converting-onboarding/SKILL.md) and its reference files to a chat. Ask the assistant to follow them. The skill itself needs no API key or running service.

## One brief, two working designs

We gave two fresh sessions of the same AI [the same product brief](demo/brief.md). Only the second got the skill. We built both proposals with the same controls, artwork and type so you can compare the decisions.

<a href="https://lumpinif.github.io/high-converting-onboarding/">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="media/kissa.jpg">
    <img src="media/compare.webp" width="100%" alt="Two Kissa flows. The left asks for preferences, then teaches a phrase. The right starts with the phrase and later hides it so you can try from memory.">
  </picture>
</a>

**Try getting it wrong.** [Open the demo](https://lumpinif.github.io/high-converting-onboarding/), pick *Ocha* (tea) on both sides, then try again. On a phone, switch versions at the top. Each keeps your place.

| Moment | [Without the skill](demo/without.md) | [With the skill](demo/with.md) |
|---|---|---|
| Opening the app | Confirm level and interests. | See the order immediately. Change the suggested settings if needed. |
| Ordering coffee | Fill in one missing word. | Pick a whole sentence. |
| Getting it right | Save a practice goal and finish. | Say the order from memory, reveal it, then choose or skip a goal. |

The second design takes **one extra tap** on the default path. It gives the learner a chance to practice without hints. It could also cost us people who would have finished. The demo never listens to you. [See how we’d test recall two days later](demo/README.md#how-to-test-it).

## What the skill asks

[Manu Zürcher’s research on onboarding psychology](https://x.com/manu_zurcher/status/2136436724754780363) gave us four questions to start with.

| A first-time user might ask | A change to try |
|---|---|
| Is this for me? | Let someone try the task they came for. Ask a setup question when the answer changes the next screen. |
| How hard will this be? | Start with an example. Make defaults easy to change. |
| Can I do this? | Let them try without hints. Show what they actually saved or finished. |
| Can I trust you? | Explain who can see their work, what costs money and what happens if they say no. |

We extended those questions to what happens after an interruption, a declined permission, a payment or a handoff to someone else.

- **Ticket wallet** — Can I still open my ticket offline after restarting my phone?
- **Shift scheduling** — Did someone accept the shift I needed covered?
- **Guitar lessons** — Can I play the chord after the diagram disappears?

[Explore ten product patterns](skills/high-converting-onboarding/references/patterns.md) · [Plan a fair test](skills/high-converting-onboarding/references/measurement.md)

## What the evidence supports

[Retrieval research](https://pubmed.ncbi.nlm.nih.gov/18276894/) found that repeatedly recalling foreign vocabulary helped students remember it later. That finding inspired the extra step in Kissa. A single prompt in an app still needs a test.

[Wikimedia’s experiment](https://www.mediawiki.org/wiki/NEWTEA) estimated that the share of newcomers making a first article edit rose from 21.6% to 24.1%. The team also checked whether edits were reverted. That second check matters. A first edit alone tells you little about its quality or whether the editor will return.

[Read the source notes](skills/high-converting-onboarding/references/evidence.md) for more cases, including ASL Bloom, Zumba and Duolingo, and the limits of each result.

**We compared AI designs. We haven’t measured a conversion lift.** In a [separate blind review](evals/README.md) of three briefs, the skill version invented a first charge date. We changed the instructions to flag missing payment terms and [tested a new brief](evals/README.md#follow-up-after-fixing-the-skill). You can inspect the prompts, answers and scoring.

---

[How we built the demo](demo/README.md) · [Report a counterexample](https://github.com/lumpinif/high-converting-onboarding/issues) · [MIT license](LICENSE)

The license covers original code and text. The wallpaper, third-party assets and linked research retain their own terms.
