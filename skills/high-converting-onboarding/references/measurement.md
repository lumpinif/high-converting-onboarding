# Measure a useful first session

## Define the decision before the design

1. Write the job, business objective, suspected obstacle and a rival explanation. Example, people may skip the first lesson because the topic is wrong or the audio fails. Check playback errors before adding a quiz.
2. Define eligibility, unit, entry, denominator, success, deadline and exclusions before assignment. Use the same success rule in both arms. Assign once before the first change, keep assignment through sign-in and count all assigned eligible units, including refusals and exits. When teammates influence one another, consider workspace assignment and cluster-aware power and analysis.
3. Choose one primary outcome, a minimum worthwhile change, harm limits and a follow-up date. Use the baseline and traffic to plan power, sample size and a stopping rule. Fix a horizon or use a valid sequential design. Avoid stopping on the first favorable day. With sparse traffic, run task observations and report unresolved uncertainty.
4. Vary one suspected cause where possible. To test personalization, ask both groups the same question, then vary whether the first task uses the answer. To test the cost of asking, compare against no question. Label a bundled redesign as a bundle.

## Build a small event contract

Illustrative example for a learning app. Times start at assignment. Use elapsed time for deadlines and specify the timezone for distinct practice days.

| Event | Count when | Exclude |
|---|---|---|
| assigned | First eligible entry, before changed UI | Staff and known test accounts identified before assignment |
| task_started | A person attempts the first dialogue | Auto-play and tour views |
| activated | Within 24 hours they finish and pick the correct reply without help | Hints, demo data and duplicate completions |
| repeated | After activation they pass another dialogue on another local date within 168 hours of assignment | Reloads and same-day retries |
| paid_use | A valid payment and a qualifying paid action both occur within the chosen window | Free trials and test purchases |

Keep minimum fields such as experiment, arm, pseudonymous unit, timestamp, event ID, task type, assistance flag and result category. Log at the point that knows the result. Avoid raw files, answers, contacts and sensitive text. Respect consent and retention limits. If outcome collection differs across arms, quantify missingness and stop causal interpretation until resolved. Do not identify people across devices without a legitimate basis.

- Activation = unique activated units / eligible assigned units.
- Repeat = unique units with activation followed by qualifying repeat / eligible assigned units with complete observation windows. Wait for both groups to mature. Do not select only active people.
- For speed, plot the share of all assigned units successful by 1, 5 and 10 minutes or job-specific times. A median among finishers can fall when slow people quit.
- For paid outcomes, keep a fixed observation window through renewal and refunds. Pair conversion with successful use, refunds, support and cancellation completion. Define gross and net measures separately.

## Two traps from Zürcher, recomputed with illustrative inputs

**Extra friction must pay for itself.** If success requires a start, success probability equals start probability times conditional success. At 80% reach and 50% completion, 40% succeed. At 70% reach, completion must exceed 40/70 (about 57.14%) to improve overall success. For multiple entry paths count the union of successful people once.

**The winner can reverse.** Each column below includes 1,000 assigned learners.

| Outcome | A | B |
|---|---:|---:|
| Setup completed | 700 | 850 |
| First independent success | 420 | 408 |
| Returned and succeeded | 210 | 170 |

B gains 15 percentage points of setup completion and loses 4 points of repeat use. Comparing 420/700 with 408/850 alone cannot tell whether the lesson became harder. Different people may now reach it. These numbers illustrate arithmetic, not an observed experiment.

## Decide

Exercise both paths with success, denial, skip, cancellation, account change, retries and delayed callbacks. Check assignment balance against the intended split, duplicate events, ordering, missing outcomes and exposure contamination. Investigate unexpected sample ratios before reading effects.

Report raw counts, absolute percentage-point difference, relative lift when the baseline is nonzero, and an uncertainty interval appropriate for the randomization unit. Separate exploratory segments from planned comparisons. Check novices and experts, devices, languages and assistive access where data permits. Suppress tiny sensitive groups.

Ship only if the result meets the agreed decision rule and harms stay within limits. Pause on data faults, unintended charges, lost work or access failures. If estimates still include material harm and benefit, call the result inconclusive. A model comparison evaluates proposals. A usability session reveals failures. Only a suitable product experiment estimates incremental conversion.
