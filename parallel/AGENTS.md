# Build Parallel

Parallel is an issue tracker for product teams. You build it on Zaytra from the two files in this folder.

- `prompt.md` describes the product: data, access, commands, screens, states and acceptance. It has more than 12,000 lines, so never load it whole. Read the list of sections at the top, then only the section you need.
- `style.md` is the design system. Read it before you build a screen.

## Order

1. Read sections 00 to 04 of `prompt.md`.
2. In this folder, create the project with `npx zaytra@0.1.0-beta.8 create parallel` and read its `AGENTS.md`.
3. Write the business rules in `specs/canonical/` and show them to the user before you write code.
4. Build one feature at a time. Read its commands in section 06, its screens in section 09 and their states in section 11.
5. Check the result against section 15.
