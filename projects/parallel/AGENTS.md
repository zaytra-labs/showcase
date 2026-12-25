# Build Parallel

Parallel is an issue tracker for product teams. You build it on zaytra from the three files in this folder.

- `prompt.md` describes the product: data, access, commands, screens, states and acceptance. It has more than 11,000 lines, so never load it whole. Read the list of sections at the top, then only the section you need.
- `style.md` is the design system, section 10 of the description. Read it before you build a screen.
- `design.html` is the drawn design: a feature map and 17 sheets with every flow, screen state and click. It is a 4 MB packed page, so do not read its source: open it in a browser and look at the sheet of the feature you build. Find each screen by its name in section 11 of `prompt.md`.

## Order

1. In this folder, run `npx giget@latest gh:zaytra-labs/showcase/skills skills`.
2. Read `skills/zaytra-product-build/SKILL.md` and follow it from the first stage to the last. When it or
   another skill names a skill, read `skills/<name>/SKILL.md`. If a file is missing, stop and tell the
   user.
3. Create the project in this folder, in `parallel/`.
4. Show the specs to the user before you write code.
5. The acceptance is section 15 of `prompt.md`.
