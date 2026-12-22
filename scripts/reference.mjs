import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const output = ["# Function reference", "", "Generated from JSDoc comments by `bash scripts/check.sh`.", ""];
let documented = 0;

// The project uses named declarations for all functions, including event handlers.
for (const directory of ["app", "tests", "scripts"]) {
  for (const file of readdirSync(directory, { recursive: true }).sort()) {
    if (!file.endsWith(".mjs")) continue;
    const path = directory + "/" + file;
    const source = readFileSync(path, "utf8");
    const declarations = source.matchAll(/^[ \t]*(?:export )?(?:async )?function (\w+\([^)]*\))/gm);
    output.push("## " + path, "");
    for (const match of declarations) {
      const prefix = source.slice(0, match.index).trimEnd();
      const line = source.slice(0, match.index).split("\n").length;
      const start = prefix.lastIndexOf("/**");
      const comment = prefix.slice(start + 3, -2).replace(/^\s*\* ?/gm, "").trim();
      if (start < 0 || !prefix.endsWith("*/") || !comment || comment.includes("*/")) {
        throw new Error(`Missing JSDoc for ${match[1]} in ${path} at line ${line}`);
      }
      const description = comment.replace(/^@(param|throws|returns) /gm, "- **$1** ");
      output.push("[`" + match[1] + "`](../" + path + "#L" + line + ")", "", description, "");
      documented++;
    }
  }
}
writeFileSync("docs/reference.md", output.join("\n"));
console.log(`Generated documentation for ${documented} functions.`);
