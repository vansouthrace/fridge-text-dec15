import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, gate 1-160 chars. Lowercase, dry, slightly needy: the fridge
// counted the grape, and it is keeping receipts.
const line =
  "you took one grape. one. i am not a slot machine, and the salad drawer is not paying out at 3am.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} outside gate 1-160`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${line.length} chars)`);
