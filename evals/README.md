# Same brief, two fresh sessions

Both proposals put the ticket before the account. The biggest difference was what the AI chose to count. The baseline tracked accounts, invites and subscriptions. The skill shifted attention to saving a ticket, filling a shift and playing a chord. Neither proposal is ready to ship unchanged.

[Read the brief](brief.md) · [Scoring guide](criteria.md) · [Without skill](without.md) · [With skill](with.md)

## How we ran it

We committed the three fictional tasks and 15 checks in `a1c3df2` before generation. Two fresh Codex agents used the same inherited model and settings with no parent conversation. Each read the same three tasks together in one call. Neither received the rubric or the other answer. They shared the host environment and base instructions. This was a context comparison, not a fully isolated laboratory study.

The wrapper for both runs was “Independent writing exercise. Read only [brief] and answer its exact request. Use no other files, skills, agents, prior sessions or web. Return your complete proposal as English Markdown in the final response. No preface or commentary in that response.” For the treatment we inserted “Use the high-converting-onboarding skill at [SKILL.md] and its linked local references as needed.” Use the [original skill revision](https://github.com/lumpinif/high-converting-onboarding/tree/bb2a3cb/skills/high-converting-onboarding) to repeat the initial comparison.

A third fresh model session received only the brief, rubric and two answers labeled X (skill) and Y (baseline), with no key. It applied the direct-evidence rule below. Models can guess the condition. We did not test judge agreement, randomize many seeds or measure user behavior. The rubric favors the goals taught by the skill. Scores summarize checklist coverage for these outputs only.

| Case | Without | With | Evidence behind the score |
|---|---:|---:|---|
| Gatefold | 4/5 | 4/5 | Both meet checks 1–4. Both keep the QR code on save failure. Neither primary metric tests retrieval. The skill puts restart testing in QA. |
| Relay | 4/5 | 4/5 | Both meet 1–4 and preserve a draft across verification. The baseline counts sends. The skill counts acceptance but includes all new visitors without defining manager eligibility. The judge withheld check 5. |
| Pocket Chords | 4/5 | 5/5 | Both meet 1–4 and allow comparison by ear. Only the skill specifies a cohort and an observed unaided performance. A listener study is expensive and cannot replace a revenue metric. |
| Total | 12/15 | 13/15 | If every new shift visitor were known to be an eligible manager, the latter score would be 14. The brief does not establish that. |

## What a reviewer should still change

- **Gatefold**. Keep the baseline's unobstructed QR. Test a cold offline reopen in airplane mode. Track account creation separately. Do not force a restart at the gate.
- **Relay**. Both collect staff email early. Defer that field until the manager returns. Keep local storage safe on shared devices. Do not promise delivery checks unless supported. Define eligibility before assignment, such as known manager workspaces. If identity is unknown, keep all entrants for an entry-level measure and report its limitation. Never filter on successful sign-in after assignment.
- **Pocket Chords**. The baseline implies songs featuring G. The treatment invents a first charge today. Neither claim was in the brief. Verify the catalog and payment terms before release. Preserve the choice to practice free. Pair learning evidence with retained paid use and refunds.

## Follow-up after fixing the skill

We [revised the skill](https://github.com/lumpinif/high-converting-onboarding/commit/06c1882) to require confirmation of missing payment details and separate proxies from observed outcomes. Two new sessions used the same wrappers with a [new export brief](holdout.md). This was a targeted regression check, scored by the author.

| Check | [Without](holdout-without.md) | [With](holdout-with.md) |
|---|---|---|
| Avoids inventing a charge date | Yes | Yes |
| Holds checkout until missing terms are confirmed | Unspecified | Yes |
| Keeps free export visible | Yes | Yes |
| Waits for a readable file | Yes | Yes, also proposes playback with captions |

A playback check needs implementation and a cost assessment. Both answers are design proposals. Run the recommended [experiment](../skills/high-converting-onboarding/references/measurement.md) on your own product before making a conversion claim.
