/* Runs after `next build`.
   On Windows, Next.js writes page preload files as  __next.about/__PAGE__.txt
   but browsers ask for                              __next.about.__PAGE__.txt
   Without them every link does a full page reload. Does nothing where names are already right. */
import { copyFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

let fixed = 0;
function flatten(folder, prefix, target) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const name = `${prefix}.${entry.name}`;
    const from = join(folder, entry.name);
    if (entry.isDirectory()) flatten(from, name, target);
    else if (!existsSync(join(target, name))) {
      copyFileSync(from, join(target, name));
      fixed++;
    }
  }
}
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "_next" || entry.name === "assets") continue;
    const path = join(dir, entry.name);
    if (entry.name.startsWith("__next.")) flatten(path, entry.name, dir);
    else walk(path);
  }
}
walk("out");
console.log(`fix-export: ${fixed} preload files renamed for the web`);
