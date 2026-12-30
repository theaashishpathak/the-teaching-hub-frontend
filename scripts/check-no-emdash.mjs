import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const TARGET_DIRS = ["src", "public"];
const EM_DASH_REGEX = /\u2014|&mdash;|&#8212;/g;
const TEXT_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".css",
  ".json",
  ".md",
  ".mdx",
  ".html",
  ".svg",
  ".txt",
  ".xml",
]);

const matches = [];

function walk(dirPath) {
  if (!fs.existsSync(dirPath)) return;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
      continue;
    }
    if (!TEXT_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      continue;
    }
    const content = fs.readFileSync(fullPath, "utf8");
    const lines = content.split(/\r?\n/);
    lines.forEach((line, index) => {
      if (EM_DASH_REGEX.test(line)) {
        matches.push({
          file: path.relative(ROOT, fullPath),
          line: index + 1,
          text: line.trim(),
        });
      }
      EM_DASH_REGEX.lastIndex = 0;
    });
  }
}

for (const dir of TARGET_DIRS) {
  walk(path.join(ROOT, dir));
}

if (matches.length > 0) {
  console.error("Em-dash check failed. Remove all em-dashes before pushing:");
  for (const item of matches) {
    console.error(`  ${item.file}:${item.line} -> ${item.text}`);
  }
  process.exit(1);
}

console.log("Em-dash check passed: 0 em-dashes found in src/ and public/.");
