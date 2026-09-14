\# CLAUDE.md — Project rules for pathpilot-ai



\## Validation

1\. Validation logic lives in exactly one function per form

&#x20;  (e.g. `validateCareerSettings`). Components consume its result via a

&#x20;  single boolean check (`hasCareerSettingsErrors`) and never re-run an

&#x20;  individual field check independently. A duplicated check is not a safety

&#x20;  net — it's a second source of truth that can silently drift from the

&#x20;  first, producing failures with no visible error and no success state.



\## Testing

2\. Every test file using `@testing-library/react` must call Testing

&#x20;  Library's `cleanup()` in an `afterEach` hook in the shared test setup

&#x20;  (`src/test/setup.ts`), not per-test-file. Missing cleanup causes DOM

&#x20;  accumulation across tests and non-deterministic `getByLabelText` /

&#x20;  `getByRole` matches that look like flaky tests but are actually a harness

&#x20;  bug.

3\. Every form component ships with tests for at minimum: empty submission,

&#x20;  whitespace-only input, and over-max-length input. A form PR without these

&#x20;  three cases is not review-complete, regardless of whether the happy path

&#x20;  is tested.



\## Accessibility

4\. Every invalid form field must set `aria-invalid="true"` and

&#x20;  `aria-describedby` pointing at the id of its visible error message. On

&#x20;  failed submit, focus moves programmatically to the first invalid field

&#x20;  (via a ref), not just to the top of the form.

5\. `aria-invalid` / `aria-describedby` are applied to actual form control

&#x20;  roles (input, select, radio) — not to a wrapping `<fieldset>`, which has

&#x20;  role `group` and isn't a defined target for those attributes per the ARIA

&#x20;  spec.

