# zaytra showcase

Prompts and styleguides of the products at [zaytra.com/showcase](https://zaytra.com/showcase/). Give a folder to your agent and it builds the product on [zaytra](https://github.com/zaytra-labs/zaytra).

| Project | What you get |
| --- | --- |
| [parallel](parallel/) | Issue tracker for product teams |

## Get one project

Paste this into your coding agent. It downloads only the `parallel` folder, without the other projects and without git history.

```text
Run `npx giget@latest gh:zaytra-labs/showcase/parallel parallel`,
then read parallel/AGENTS.md and build the product it describes.
```

For another project, replace `parallel` with its folder name in all three places.

## Layout

```text
<project>/
  AGENTS.md    where the agent starts
  prompt.md    the full description of the product, sections 00 to 16
  style.md     the design system, sections 10.1 to 10.14
  design.html  the drawn screens and flows, if the project has them
_template/     the same files with empty sections, for a new project
```

Projects do not depend on each other. Everything a project needs is in its folder, because people download that folder alone.

## Add a project

1. Copy `_template` to a folder named after the product, in lowercase.
2. Fill in all three files, and add `design.html` if you have a design. Keep the section numbers and their order.
3. Add the project to the table above.
4. Run `node scripts/check-projects.mjs` and `node scripts/check-language.mjs`.
