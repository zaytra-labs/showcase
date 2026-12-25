# Zaytra showcase

Each folder describes one product. To build a product, start from the `AGENTS.md` in its folder.

## Projects

Every project folder has the same files and the same numbered sections as `_template`. A folder must
work on its own, because people download it without the rest of the repository: never link to files
outside it. `node scripts/check-projects.mjs` checks this and runs in CI. See "Add a project" in
`README.md`.

## Language

English is the only language of this repository. Prompts, styleguides, documentation, file names,
commit messages and pull requests are written in English.

- `node scripts/check-language.mjs` fails on letters from non-Latin scripts in tracked file paths
  and text files, including `\u` escapes of such letters, and on text files in other encodings. It
  runs in CI. The `PR language` workflow runs the same check on the title and body of a pull request
  and on the messages of its commits.
- The only exceptions are listed in `.language-allowlist`. Add an entry only for data that is
  non-English by nature, with a comment that explains why, and keep the expression narrow.
