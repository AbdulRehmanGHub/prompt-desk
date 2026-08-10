import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const deskRoot = path.join(__dirname, "..");
const source = path.resolve(deskRoot, "..", "cursor-prompt-pack", "prompts");
const dest = path.join(deskRoot, "content", "prompts");

if (!fs.existsSync(source)) {
  console.error(`Source not found: ${source}`);
  console.error("Expected ../cursor-prompt-pack/prompts next to prompt-desk.");
  process.exit(1);
}

fs.rmSync(dest, { recursive: true, force: true });
fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.cpSync(source, dest, { recursive: true });

const count = countMd(dest);
console.log(`Synced ${count} prompts → content/prompts`);
console.log(`From: ${source}`);

function countMd(dir) {
  let n = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) n += countMd(p);
    else if (entry.name.endsWith(".md")) n++;
  }
  return n;
}
