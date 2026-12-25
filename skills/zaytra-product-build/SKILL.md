---
name: zaytra-product-build
description:
  "Take a Zaytra product from its description files to acceptance: write the specs and the code of
  the whole product, review it against the specs, test it in a real browser and write the tests, then
  run every check and fix what fails. Use when asked to build a product end to end or to continue such
  a run. Only for customer projects, not for the Zaytra framework repository."
---

# Take a product from the start to acceptance

This skill joins the skills below into one run. It sets the order of the stages and when the next may
start. How to do a stage is in its skill: load it when the stage begins. Where a skill runs checks or
commits earlier than the order here allows, this skill wins. If the `AGENTS.md` of the created project
says to start with `zaytra-saas-app`, ignore that skill: it describes another order of work.

| Skill                | What it does                                           |
| -------------------- | ------------------------------------------------------ |
| `zaytra-spec-write`  | Turns the description into specs                       |
| `zaytra-code-write`  | Prepares the project and the plan, writes the code     |
| `zaytra-code-review` | Checks the current diff against the specs and fixes it |
| `zaytra-visual-test` | Writes e2e tests and walks every flow in the browser   |

## Stages

Do not start a stage until the previous one has met its condition.

1. **Start.** Check that all four skills, the description files and a browser you can control are
   available. Ask once for every permission the run needs, such as running tests and committing.
   Prepare the project with `zaytra-code-write` and commit it before any change of yours, so that
   the diff holds the whole product and nothing else.
   _Done when_ nothing is missing and the empty project runs.
2. **Specs.** Make the plan with `zaytra-code-write` and write the specs of the whole product with
   `zaytra-spec-write`.
   _Done when_ every item of the description has a rule or a recorded reason, and the user has
   approved the specs if the description asks for that.
3. **Code.** Write the code of the whole product with `zaytra-code-write`, feature by feature.
   Run only what the code needs to be written, such as code generation.
   _Done when_ every feature in the plan is written, or blocked with a reason.
4. **Review.** Review the whole diff with `zaytra-code-review` and fix every mismatch.
   _Done when_ every rule is `matches` or `fixed`, or blocked with a reason.
5. **Visual test and tests.** Build and start the product, and fix what stops it. Then follow
   `zaytra-visual-test`: write the e2e tests, walk every flow in the browser, compare the screens
   with the design and fix the defects. Write unit tests for the rules the browser cannot show. Do
   not run the tests yet.
   _Done when_ every row of `coverage.md` has a test and was checked in the browser, or is blocked
   with a reason.
6. **Checks.** Run everything and fix what fails, in this order: formatting, linters, types, spec
   validation, builds, unit tests, e2e tests. After the last fix run all of them again.
   _Done when_ all of them pass in one run on the same code. Then commit.
7. **Hand over.** Report the features built and the acceptance checks passed out of the total, the
   result of the last run, how to run the product, deviations from the description, blocked items with
   reasons, platform defects and the next steps.

## Constraints

- Never skip, merge or reorder stages, and never do the work of a stage without its skill. If a skill
  is missing, stop and tell the user.
- Do not run tests, linters, type checks or formatting before stage 6. The only exceptions are the
  builds that start the project in stages 1 and 5 and the validation of the specs in stage 2.
- Do not commit between stages 2 and 6: the review covers only the uncommitted diff. Never discard,
  reset or stash it.
- Go from stage to stage without asking. Stop only where a skill requires an answer from the user;
  while you wait, go on with the work that does not depend on it.
- A blocked feature does not stop the run. Record the reason and take the next one.
- Keep the state in files, not in memory: the plan and the current stage in `specs/docs/product.md`,
  the browser checks in `coverage.md`. When you continue a run, read both and start from the first
  unfinished item.
- Every fix must match the specs. If the spec itself is wrong, correct it with `zaytra-spec-write`
  first, then the code.
- If a fix in stage 6 changes a screen or a flow, check it in the browser again.
- Never make a check pass by weakening it: do not skip or delete tests, loosen assertions, silence
  lint rules or bypass types.
- Call the product accepted only when every stage has met its condition. Otherwise name what is left.
