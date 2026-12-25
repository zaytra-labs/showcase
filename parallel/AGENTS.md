# Build Parallel

Parallel is an issue tracker for product teams. You build it on zaytra from the three files in this folder.

- `prompt.md` describes the product: data, access, commands, screens, states and acceptance. It has more than 11,000 lines, so never load it whole. Read the list of sections at the top, then only the section you need.
- `style.md` is the design system, section 10 of the description. Read it before you build a screen.
- `design.html` is the drawn design: a feature map and 17 sheets with every flow, screen state and click. It is a 4 MB packed page, so do not read its source: open it in a browser and look at the sheet of the feature you build. Its "On the screen" links lead to files that are not here. Find the screen by its name in section 11 of `prompt.md`.

## Order

1. Read sections 00 to 04 of `prompt.md`.
2. In this folder, create the project with `npx zaytra@latest create parallel` and read its `AGENTS.md`.
3. Write the business rules in `specs/canonical/` and show them to the user before you write code.
4. Build one feature at a time. Read its commands in section 06, its screens in section 09 and their states in section 11.
5. Check the result against section 15.
