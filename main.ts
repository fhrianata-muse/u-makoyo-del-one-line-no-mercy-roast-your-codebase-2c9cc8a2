import * as fs from "fs";
import * as path from "path";

// One Line, No Mercy: Roast Your Codebase — one brutal, specific line.
// Chosen concept (Neon High V1, verified 161 chars): the checkout handler
// that swallows every payment gateway crash and still returns HTTP 200.
const ENTRY =
  "Our checkout handler catches every payment gateway crash and still returns HTTP 200 so the uptime board stays at five nines while we ship failed orders for free.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY, "utf8");
const text = fs.readFileSync(entryPath, "utf8");
if (text.length < 1 || text.length > 180 || text.trim().length === 0) {
  throw new Error(`entry length ${text.length} outside gate 1-180`);
}
console.log(`entry.txt: ${text.length} chars`);
