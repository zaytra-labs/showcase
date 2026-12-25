# zaytra showcase

Prompts and styleguides of the products at [zaytra.com/showcase](https://zaytra.com/showcase/). Give a folder to your agent and it builds the product on [zaytra](https://github.com/zaytra-labs/zaytra).

| Project | What you get |
| --- | --- |
| [parallel](projects/parallel/) | Issue tracker for product teams |

## Get one project

Paste this into your coding agent. It downloads only the `parallel` folder, without the other projects and without git history.

```text
Run `npx giget@latest gh:zaytra-labs/showcase/projects/parallel parallel`,
then read parallel/AGENTS.md and build the product it describes.

You may install dependencies, start Docker, run tests and commit locally
in the created project. Don't push. Don't ask me to approve the specs or
the stages: decide, record the decision and continue. Stop only if
a required file or tool is missing.
```

You need Node.js 22.18 or newer, npm 11, Docker with Compose and an agent that can control a browser.

For another project, replace `parallel` with its folder name in all three places.

## Layout

```text
projects/<project>/
  AGENTS.md    where the agent starts
  prompt.md    the full description of the product, sections 00 to 16
  style.md     the design system, sections 10.1 to 10.14
  design.html  the drawn screens and flows, if the project has them
skills/<skill>/
  SKILL.md     one part of the work, shared by all projects
```

Projects do not depend on each other. The whole description of a product is in its folder, because people download that folder alone. The first step of its `AGENTS.md` downloads the skills.

## Skills

The agent starts with [zaytra-product-build](skills/zaytra-product-build/SKILL.md). It takes a product from its description to acceptance and names the other skills when they are needed. To get only the skills, run:

```bash
npx giget@latest gh:zaytra-labs/showcase/skills skills
```

## Add a project

1. Create a folder in `projects/` named after the product, in lowercase.
2. Add `AGENTS.md`, `prompt.md` and `style.md`, and `design.html` if you have a design. Copy the "Order" section of `AGENTS.md` from another project.
3. Add the project to the table above.
4. Run `node scripts/check-projects.mjs` and `node scripts/check-language.mjs`.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Report security problems privately, as described in [SECURITY.md](SECURITY.md).

## License

[Apache-2.0](LICENSE). Third-party material keeps its own license: the Inter font files packed into `projects/parallel/design.html` are under the SIL Open Font License 1.1, included in that file.
