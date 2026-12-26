# Build Parallel

Parallel is an issue tracker for product teams. You build it on zaytra from the three files in this folder.

- `prompt.md` describes the product: data, access, commands, screens, states and acceptance. It has more than 11,000 lines, so never load it whole. Read the list of sections at the top, then only the section you need.
- `style.md` is the design system, section 10 of the description. Read it before you build a screen.
- `design.html` is the drawn design: a feature map and 17 sheets with every flow, screen state and click. It is a 4 MB packed page, so do not read its source: open it in a browser and look at the sheet of the feature you build. Find each screen by its name in section 11 of `prompt.md`.

## Before you start

- You need Node.js 22.18 or newer, npm 11, Docker with Compose and a browser you can control. If one of them is missing, stop and tell the user.
- If a port is busy, do not stop a process you did not start. Tell the user which port it is.
- When the description leaves something open, choose the simplest option that follows its rules and record the decision. Do not ask.
- The product needs no real keys. Without a payment provider, a model, GitHub or Google keys it follows "Demo mode" in section 13 of `prompt.md`. The payment page belongs to the provider: never build a card form.

## Order

1. In this folder, run `npx giget@latest gh:zaytra-labs/showcase/skills skills`.
2. Read `skills/zaytra-product-build/SKILL.md` and follow it from the first stage to the last. When it or
   another skill names a skill, read `skills/<name>/SKILL.md`. If a file is missing, stop and tell the
   user.
3. Create the project in this folder, in `parallel/`.
4. Write the specs, record your decisions and continue. Do not wait for an approval of the specs or
   between the stages.
5. The acceptance is section 15 of `prompt.md`.
