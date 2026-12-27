# High-Converting Onboarding

Two versions of the same Japanese lesson. One asks about your level. The other already shows you how to order coffee.

[**Try both versions**](https://lumpinif.github.io/high-converting-onboarding/) · [Watch 20 seconds](https://github.com/lumpinif/high-converting-onboarding/releases/download/v1.1.0/Kissa.mp4) · [See the brief and both answers](demo/README.md)

[![Kissa, without and with the skill. The first screen on the left asks for preferences. On the right you can already practice the coffee order.](media/kissa.jpg)](https://lumpinif.github.io/high-converting-onboarding/)

Give your AI agent a first-run flow, screenshots or a brief. This skill helps it find the first useful result, write the screens that get someone there and design a test that could prove the idea wrong.

## Install

With the [Skills CLI](https://github.com/vercel-labs/skills), run this from your project and select your agent.

```sh
npx skills add lumpinif/high-converting-onboarding
```

Or [download the skill](https://github.com/lumpinif/high-converting-onboarding/releases/download/v1.1.0/high-converting-onboarding.zip) and extract the folder into a directory your agent scans for skills. Keep the references beside [SKILL.md](skills/high-converting-onboarding/SKILL.md). The skill uses plain Markdown with optional agent metadata. It needs no API key, scripts or runtime dependencies.

Paste this into an agent that supports named skills, or attach the files to a fresh chat and ask it to follow the instructions.

> Use $high-converting-onboarding to review our first run. A manager needs Friday’s shift covered. We ask for an account, then a team invite, then shift details. A manager must sign in before publishing. Show one smaller change, exact button labels, what happens after email verification and how we’ll know it helped.

## What should change?

| If you see… | Ask the agent to… |
|---|---|
| A five-question setup wizard | Show which answers change the first useful task. Keep necessary checks. |
| A permission prompt at launch | Explain the benefit in context and design the path after refusal. |
| A tutorial everyone finishes | Test whether someone can do the next task without help. |
| More trials and more refunds | Check cost clarity, retained paid use and cancellation. |
| A utility people rarely reopen | Verify it still works when needed. A repeat visit can signal a failure. |

[Product patterns](skills/high-converting-onboarding/references/patterns.md) cover ten scenarios, from quiet utilities to team products. [Measurement notes](skills/high-converting-onboarding/references/measurement.md) cover event definitions, fair comparisons, missed outcomes and stopping rules.

## What we tested

The [Kissa demo](demo/README.md) uses two independent storyboards and one shared implementation. The skill gets to practice sooner but takes an extra click to finish. You can test that trade-off yourself.

In an earlier comparison, two fresh AI sessions got the [same three briefs](evals/brief.md). One received the skill. A separate model reviewed the answers without the condition labels. Both handled the first screens well. The skill changed what counted as success and also made an unsupported assumption about a charge date. We fixed that instruction and [tested a fourth brief](evals/README.md#follow-up-after-fixing-the-skill).

This comparison evaluates generated proposals. We have no live conversion lift to report. Use the measurement guide to test your own product.

## Credit and license

Built on [Manu Zürcher’s *The Hidden Psychology of High-Converting Onboarding*](https://x.com/manu_zurcher/status/2136436724754780363). We expanded the framework with research on defaults, expertise, accessibility, team effects, payment choices and measurement. The [source notes](skills/high-converting-onboarding/references/evidence.md) distinguish empirical findings from proposed applications.

[MIT](LICENSE) covers this project's original work. Linked research belongs to its respective authors. If you have a counterexample, [open an issue](https://github.com/lumpinif/high-converting-onboarding/issues) with a fictional or anonymized flow, the proposed fix and what broke.
