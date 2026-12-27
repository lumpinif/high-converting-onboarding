# Research notes and transfer limits

This is a targeted synthesis, not a systematic review. Follow the linked sources for methods and populations. The proposed tests are our applications. None of the studies evaluated this skill.

## Starting point

[Manu Zürcher, The Hidden Psychology of High-Converting Onboarding](https://x.com/manu_zurcher/status/2136436724754780363) organizes first-use hesitation around relevance, effort, confidence and trust. His eight pages connect each decision to a real task, a second occasion and an experiment. We use those questions, his case trail and [two arithmetic examples](measurement.md). The credit belongs to the original researchers and product teams for their findings. No endorsement is implied.

## What the original cases establish

| Source and evidence type | Reported observation | Testable use and limit |
|---|---|---|
| [ASL Bloom / Applica](https://www.revenuecat.com/blog/growth/asl-bloom-applica-case-study/), vendor case | A redesign around learners' motives, teachers and goals reported 15% higher trial conversion and 12% higher average revenue per user. | Compare a matching first lesson against a generic lesson. Several changes shipped together. Do not assign the lift to one question or promise fluency from lesson counts. |
| [Zumba / Perceptycs](https://www.revenuecat.com/blog/growth/zumba-perceptycs-growth-case-study/), vendor case | The team reported that only 40% of onboarding finishers saw a paywall in the earlier flow. They moved an offer earlier. | Measure both completed classes and retained paid use per entrant. Offer exposure alone cannot show either. |
| [Duolingo, streak wager](https://blog.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals/), product A/B test | Offering an optional seven-day challenge after a lesson produced a reported 14% relative gain in day-seven retention. | Keep nonparticipants in the assigned group. Day seven was reward day. Check beyond it and after a missed day. |

### Mechanisms behind the original

- [Bandura, Adams and Beyer](https://pubmed.ncbi.nlm.nih.gov/15093/) studied efficacy beliefs in behavior change. In a product, try a worked example and then a different task without prompts. Their study does not establish a software conversion effect.
- [Nunes and Drèze](https://doi.org/10.1086/500480) studied persistence under different progress frames for equal remaining work. Preserve genuine achievements, such as words already learned. Fabricated progress undermines the meaning of the indicator.
- [Milkman et al.](https://pubmed.ncbi.nlm.nih.gov/21670283/) tested concrete plans in a workplace vaccination field experiment. Try a voluntary next task tied to an occasion. A plan does not imply consent to reminders.
- [Android permission guidance](https://developer.android.com/training/permissions/requesting) recommends in-context requests and graceful degradation. Test a declined request as a first-class path.

## Extensions and counterexamples

### How much structure helps?

- [Chernev, Böckenholt and Goodman](https://www.sciencedirect.com/science/article/pii/S1057740814000916) synthesized 99 observations. Complexity, task difficulty, uncertain preferences and decision goals moderate choice overload. A short list can still force an impossible decision. Compare a reversible default with structured selection, then measure corrections and downstream fit.
- [Andersen et al., CHI](https://grail.cs.washington.edu/wp-content/uploads/2015/08/andersen2012tio.pdf) found higher play time in the most complex game and no significant engagement gain in the two simpler games. Test help against direct entry by experience. Play time is a poor target for a tool people want to finish using quickly.
- [Apple's onboarding guidance](https://developer.apple.com/design/human-interface-guidelines/onboarding) favors hands-on learning. [GOV.UK's question protocol](https://www.gov.uk/service-manual/design/form-structure) asks why each answer is needed. Combine them by using a real task as a diagnostic only if mistakes are safe and correctable.

### When does a higher conversion rate signal harm?

- [Google researchers' Android field study](https://research.google/pubs/a-large-scale-study-of-users-behaviors-expectations-and-engagement-with-android-permissions/) covered 1,719 participants in ten countries and regions. Unexpected requests were associated with more than twice the likelihood of denial. This association cannot isolate the effect of copy. Test task completion after refusal and comprehension of the scope.
- [Nouwens et al., CHI](https://arxiv.org/abs/2001.02479) demonstrated that consent interface design can change apparent agreement. A higher acceptance rate can come from a less visible refusal path. Keep refusal available and assess what people understood.
- [FTC consumer guidance](https://consumer.ftc.gov/articles/getting-and-out-free-trials-auto-renewals-and-negative-option-subscriptions) describes charges and cancellation problems. Use a plain pre-purchase review and test cancellation. This is a design safeguard, not jurisdiction-specific legal advice.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) covers focus visibility, redundant entry, accessible authentication and status messages. Check 2.4.11, 3.3.7, 3.3.8 and 4.1.3. An aggregate funnel cannot establish accessibility.

### Which behavior deserves a return visit?

- [Ryan and Deci](https://selfdeterminationtheory.org/SDT/documents/2000_RyanDeci_SDT.pdf) discuss autonomy, competence and relatedness. Use meaningful control, real mastery and optional collaboration where relevant. A forced invitation can raise sends while hurting recipients.
- [Duolingo's separate streak and daily goal experiment](https://blog.duolingo.com/improving-the-streak/) reported 3.3% higher day-14 retention after one lesson could maintain a streak. Test whether recovery after a busy day helps without reducing learning quality. This is a different experiment from the wager.
- [GOV.UK's completion guidance](https://www.gov.uk/service-manual/measuring-success/measuring-completion-rate) centers completed transactions. For a one-off document export, measure valid delivery and rework. A second visit might mean the first file failed.

### Who belongs in the experiment?

- [Google's HEART framework](https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/) connects goals to signals and metrics. Map “my teammate can take over” to a completed handoff. An invitation is an intermediate signal.
- [Detecting Network Effects](https://doi.org/10.1145/3097983.3098192) explores interference between experimental units. If a treated manager changes a colleague's experience, individual randomization may contaminate the control. Check cross-team membership even with workspace assignment.
- [Microsoft's pre-experiment guidance](https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-pre-experiment-stage/) and [experiment checks](https://learn.microsoft.com/en-us/xbox/playfab/live-service-management/game-configuration/experiments/experimentation-keys) inform the [measurement procedure](measurement.md). A suspicious split can indicate missing observations. Fix the instrumentation before drawing conclusions.
