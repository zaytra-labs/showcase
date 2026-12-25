---
name: zaytra-visual-test
description:
  "Test a web product in a real browser: cover every flow with e2e tests, walk each flow in the
  browser, verify the business logic, compare screenshots with the design and fix the defects found."
---

# Test every screen and flow in the browser

The project's own instructions, test runner and commands take precedence over this skill.

## Order of work

Do not start a step until the previous one is complete.

1. **Browser.** Prove that you can control a real browser and see its screenshots.
2. **Product.** Start it locally with synthetic data and users for every role.
3. **Expected result.** Collect it from the specifications, the design and the user's input.
4. **Coverage.** List all screens, states, flows and business rules in `coverage.md` in the test
   folder, each with its test and result: `not checked`, `passed`, `fixed`, `defect` or `blocked`.
5. **Tests.** Write e2e tests for every flow. Use Playwright if the project has no e2e runner.
6. **Browser walk.** Follow each test in the browser; check the behavior and compare the
   screenshots with the design. Fix defects, check again, then run the test.
7. **Finish.** Run the whole suite twice and the project's own checks. All must pass.
8. **Report.** Give the checked and total counts, fixes, remaining defects, blocked rows with
   reasons, and the last run result.

## Constraints

- Stop and tell the user if there is no working browser or the product does not start.
- Never replace the browser with code reading, HTTP requests or a DOM emulator.
- Never report a screen as checked without a screenshot you have looked at.
- Never test against production.
- If running tests requires permission, ask once before the first run.
- Do not add a second e2e runner.
- Update `coverage.md` after every row, so that an interrupted run can continue from it.
- Fix the cause in the product code, in the shared component when the defect repeats. Never hide a
  defect with a mask, a larger tolerance, a longer wait or a changed reference.
- Do not patch dependencies; report their defects with steps to reproduce.
- Ask the user when a fix needs a product decision.
- Claim full coverage only when every row is `passed` or `fixed` and its test passes.
