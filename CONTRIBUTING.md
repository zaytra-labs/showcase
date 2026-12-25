# Contributing to the zaytra showcase

Thank you for your interest in the showcase. This repository holds descriptions of products, not
their code. Report problems with the platform itself in
[zaytra-labs/zaytra](https://github.com/zaytra-labs/zaytra/issues).

To report a security vulnerability, do not open an issue: follow [SECURITY.md](SECURITY.md).

Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## What you can contribute

- **Fix a project.** Correct a mistake, a contradiction or a gap in its prompt or styleguide.
- **Add a project.** Open an issue first to agree on the product, then follow
  [Add a project](README.md#add-a-project).

## Rules

- A project folder in `projects/` works on its own. Do not link to files outside it.
- A skill in `skills/` works for every project. Do not mention one product in it.
- English is the only language of the repository, including commit messages and pull requests. See
  "Language" in [AGENTS.md](AGENTS.md).
- Use fictional people, companies and data. Do not include credentials or customer data.
- Submit only text, images and fonts that you have the right to publish. Keep the license notices of
  third-party material.

## Checks

You need Node.js 22 or later. There are no dependencies to install.

```bash
node scripts/check-projects.mjs
node scripts/check-language.mjs
```

## Pull requests

Keep a pull request focused on one project or one change, and describe what it changes and why.
Write commit messages in the imperative mood, for example "Add the billing screens to Parallel".

## License

By contributing, you agree that your contribution is licensed under the
[Apache License 2.0](LICENSE).
