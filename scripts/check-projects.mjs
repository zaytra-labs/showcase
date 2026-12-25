#!/usr/bin/env node
// Fails when a project folder differs from `_template`: other files, other numbered sections, a link
// that leaves the folder, or no row in README.md. People download one folder, so it must stand alone.
import { readdirSync, readFileSync } from "node:fs";
import { posix } from "node:path";

const TEMPLATE = "_template";
// Files that a project may have although `_template` does not.
const OPTIONAL = new Set(["design.html"]);
const NOT_PROJECTS = new Set([TEMPLATE, "scripts", "node_modules"]);
const problems = [];

const filesOf = (folder) => readdirSync(folder).filter((name) => name !== ".DS_Store").sort();
// Section numbers, not titles: `## 06. ...` gives "06", `## 10.6. ...` gives "10.6".
const sectionsOf = (text) => [...text.matchAll(/^## (\d+(?:\.\d+)*)\. /gm)].map((match) => match[1]);

const files = filesOf(TEMPLATE);
const readme = readFileSync("README.md", "utf8");
const projects = readdirSync(".", { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !entry.name.startsWith(".") && !NOT_PROJECTS.has(entry.name))
  .map((entry) => entry.name);

for (const project of projects) {
  if (!/^[a-z][a-z0-9-]*$/.test(project)) problems.push(`${project}: use a lowercase folder name`);
  if (!readme.includes(`| [${project}](${project}/) |`)) {
    problems.push(`${project}: add it to the table in README.md`);
  }
  const present = filesOf(project);
  for (const name of present) {
    if (!files.includes(name) && !OPTIONAL.has(name)) problems.push(`${project}/${name}: not in ${TEMPLATE}`);
  }
  for (const name of files) {
    if (!present.includes(name)) {
      problems.push(`${project}/${name}: missing`);
      continue;
    }
    const text = readFileSync(`${project}/${name}`, "utf8");
    const expected = sectionsOf(readFileSync(`${TEMPLATE}/${name}`, "utf8")).join(", ");
    const actual = sectionsOf(text).join(", ");
    if (actual !== expected) {
      problems.push(`${project}/${name}: sections are ${actual || "none"}, expected ${expected || "none"}`);
    }
    for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(#|[a-z][a-z0-9+.-]*:)/i.test(target)) continue;
      const path = posix.normalize(target.split("#")[0]);
      if (path.startsWith("..") || path.startsWith("/")) {
        problems.push(`${project}/${name}: link leaves the folder: ${target}`);
      }
    }
  }
}
for (const [, name] of readme.matchAll(/^\| \[([^\]]+)\]\(/gm)) {
  if (!projects.includes(name)) problems.push(`README.md: ${name} has no folder`);
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`Project check passed (${projects.length}).`);
