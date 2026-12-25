---
name: zaytra-code-write
description:
  "Prepare a Zaytra project and build the features of a multi-tenant SaaS product from its
  description files: AGENTS.md, prompt.md, style.md and an optional design.html. The build stage of
  zaytra-product-build; use it alone only when asked to build without review and acceptance. Only for
  customer projects, not for the Zaytra framework repository."
---

# Build a product on Zaytra

The files in the product folder describe the whole product. Turn them into a running Zaytra project.
This skill sets the order of work and its limits. Commands, code and examples are in the
documentation: open the pages linked in a step before you start it. The index of all pages is
https://zaytra.com/llms.txt.

## Sources

| File          | What it decides                                                        |
| ------------- | ---------------------------------------------------------------------- |
| `AGENTS.md`   | Where to start, the order for this product and how to read its files   |
| `prompt.md`   | The product: data, access, commands, flows, screens, states, acceptance |
| `style.md`    | The design system, section 10 of the description                       |
| `design.html` | The drawn screens and flows, if the product has them                   |

- For the product and its order of work, the product folder wins over this skill.
- For the platform, `AGENTS.md`, `specs/AGENTS.md` and `specs/system/` of the created project win
  over this skill and the site. For a pinned version see `references/versioning.md`.

## Order of work

Do not start a step until the previous one is complete.

1. **Read the folder.** Start with its `AGENTS.md`, then read the list of sections, goal, scope, map,
   access and domain model in `prompt.md`, its section about Zaytra and its project decisions.
2. **Prepare the project.** Read `references/known-issues.md`. Create the project, or keep the
   version of an existing one. Install, sync the specs, generate the code, the schema and the admin
   types, start the infrastructure and migrate. Then read the `AGENTS.md` and `specs/AGENTS.md` of the
   project.
   Docs: [installation](https://zaytra.com/docs/start/installation.md),
   [run locally](https://zaytra.com/docs/deploy/local.md).
3. **Plan.** In `specs/docs/product.md` map the objects, commands and roles of the description to
   services, aggregates and platform features, and list all product features in build order with their
   IDs and status. Refer to the description by ID instead of copying it. Record architecture
   decisions as ADRs in `specs/docs/adrs/`.
   Docs: [platform overview](https://zaytra.com/docs/platform.md),
   [organizations and projects](https://zaytra.com/docs/concepts/organizations.md),
   [permissions](https://zaytra.com/docs/platform/permissions.md).
4. **Write the specs.** Add the services with the CLI, then write their specs with
   `zaytra-spec-write`. Show them to the user before you write code if the folder's `AGENTS.md` asks
   for it.
   Docs: [add a service](https://zaytra.com/docs/services/add-a-service.md).
5. **Write the code of the whole product**, one feature at a time. For each feature in the plan:
   1. Read its commands, flows, screens and states in `prompt.md`, and its sheet in `design.html`.
   2. Write the backend by the pages below. For what they do not cover, such as public HTTP routes,
      use `specs/system/` and the types in `node_modules/zaytra/dist/`.
   3. Write the screens, following `style.md`.
   4. List its files in the `implementation` of its specs and update its status in the plan.

   Docs: [service contract](https://zaytra.com/docs/agents/service-contract.md),
   [workflows](https://zaytra.com/docs/platform/workflows.md),
   [events](https://zaytra.com/docs/platform/events.md),
   [extend the core](https://zaytra.com/docs/services/extend-core.md),
   [notifications](https://zaytra.com/docs/platform/notifications.md),
   [admin panel](https://zaytra.com/docs/platform/admin.md),
   [GraphQL API](https://zaytra.com/docs/reference/graphql.md).
6. **Report** the features built out of the total, how to run the product, deviations from the
   description, and known gaps and defects.

The review against the specs, the tests, the browser and the final checks are not part of this skill.
`zaytra-product-build` runs them after the code of the whole product is written.

## Constraints

**Description**

- Build the full scope of the description. Never drop, simplify or postpone a feature silently, and
  never add what it excludes.
- Do not invent product behavior, texts or sizes that the files define. Look them up by ID.
- Never load a large file whole. Read the list of sections, then only the section you need. Open
  `design.html` in a browser, never its source.
- Never edit the description files.
- Decide yourself what the files leave open and record it. Ask the user only when the files
  contradict each other and their stated priority does not settle it, or when the platform cannot do
  what they require.
- Do not imitate a provider or integration that is not configured. Show the behavior the description
  gives for that case.

**Platform**

- Work only in a customer project. Stop in the framework repository: `@zaytra/services` in the root
  `package.json`, or `packages/zaytra/`.
- Never rebuild what the platform provides: sign-in, organizations, projects, roles, audit,
  notifications, files, events, workflows, billing, limits and the admin shell.
- Never use the name of a built-in service for your own.
- Scope all business data by `project_id`. Map the product's roles to the platform's permissions.

**Work**

- Write code, specs, documents and commit messages in English.
- With npm, install only with npm 11 and create the project with `--no-install`.
- Write the specs before the code. If a spec turns out to be wrong or incomplete, correct it with
  `zaytra-spec-write` before you change the code.
- Never set `verified`, `failed` or `degraded` by hand, and never commit with `--no-verify`.
- Never hide a framework defect or a failed event delivery with a workaround; report it.
- Run only what the code needs to be written, such as code generation and adding a service. Do not run
  tests, linters, type checks or builds between features.
- Keep the plan up to date, so that an interrupted run can continue from it.

## Definition of done

- Every feature in scope is built, or named in the known gaps with a reason.
- Every rule in the specs has code, including authorization, tenant isolation and refusals.
- The screens cover every state and theme the description defines.
- The report says that the code has not been checked yet.
