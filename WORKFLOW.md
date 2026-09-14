\# WORKFLOW.md — Round 1 (Vague) vs Round 2 (Precise)



\## Feature

A career settings form (career goal, skill level, interest) for PathPilot AI,

built twice: once from a single vague prompt, once from a precise prompt with

file references, constraints, and a verification step.



\## Correctness

Round 1 produces a visually plausible form but has no validation logic at all —

empty or whitespace-only submissions are accepted silently, and there's no

feedback loop telling the user what's wrong. Round 2 adds a dedicated

`validateCareerSettings.ts` module with explicit rules (required fields, max

length, whitespace trimming) and a matching test suite (`validateCareerSettings.test.ts`,

4 tests) that pins that behavior down.



Round 2 wasn't flawless out of the box, though. Review caught two real defects:



1\. \*\*Duplicated validation check.\*\* `CareerSettingsForm.tsx` re-checked

&#x20;  `isSkillLevel(values.skillLevel)` after `hasCareerSettingsErrors()` had

&#x20;  already covered it — two sources of truth for one invariant. If they ever

&#x20;  diverged, a submission could fail silently: no error shown, no success

&#x20;  shown, no feedback at all. Fixed by removing the redundant check and

&#x20;  trusting the single validation function.

2\. \*\*Missing test cleanup.\*\* `src/test/setup.ts` imported jest-dom matchers

&#x20;  but never called Testing Library's `cleanup()` after each test. Rendered

&#x20;  forms accumulated across tests, so `getByLabelText` matched multiple

&#x20;  stale inputs and the suite failed non-deterministically. Fixed with an

&#x20;  `afterEach(cleanup)` hook.



Both were subtle — tests passed initially in isolation, and the redundant

check was invisible until the two conditions could diverge.



\## Accessibility

Round 1 has no explicit label-to-input association beyond whatever the vague

prompt happened to generate, and no error announcement. Round 2 wires

`aria-invalid`, `aria-describedby` linking each field to its error message,

`aria-required`, and moves focus to the first invalid field on failed submit

(`focusFirstInvalidField`). One remaining nit: `aria-invalid` is applied to a

`<fieldset>` for the skill-level radio group, which isn't a defined target for

that attribute per the ARIA spec (harmless in browsers, but not spec-correct).



\## Edge cases

Round 2's test suite (9 tests total across two files) explicitly covers:

whitespace-only input, over-length input, missing skill level while other

fields are valid, and success-message clearing on a later invalid resubmit.

Round 1 has no test coverage, so none of these are guaranteed.



\## Review effort

Round 1: \~5 minutes to accept and branch — but zero confidence in behavior.

Round 2: prompting took longer, but review + fixing was \~20–25 minutes

end-to-end (finding and fixing the two issues above, re-running

test/lint/build). Net, Round 2 was slower to prompt but faster to ship

something trustworthy — Round 1's speed is an illusion once you'd have to

build validation, tests, and a11y in afterward anyway.

