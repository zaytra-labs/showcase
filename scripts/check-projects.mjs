#!/usr/bin/env node
// Fails when a project folder has missing or unknown files, a link that leaves the folder, or no row
// in README.md. People download one folder, so it must stand alone.
import { readdirSync, readFileSync } from "node:fs";
import { posix } from "node:path";

const REQUIRED = ["AGENTS.md", "prompt.md", "style.md"];
const OPTIONAL = ["design.html"];
const NOT_PROJECTS = new Set(["scripts", "node_modules"]);
const problems = [];

const filesOf = (folder) => readdirSync(folder).filter((name) => name !== ".DS_Store").sort();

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
    if (![...REQUIRED, ...OPTIONAL].includes(name)) problems.push(`${project}/${name}: unknown file`);
  }
  for (const name of REQUIRED) {
    if (!present.includes(name)) {
      problems.push(`${project}/${name}: missing`);
      continue;
    }
    const text = readFileSync(`${project}/${name}`, "utf8");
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
