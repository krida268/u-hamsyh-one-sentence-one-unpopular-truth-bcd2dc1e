// One Sentence, One Unpopular Truth — make.fun entry.
// Writes one sentence (1-200 chars) to /output/entry.txt: the unpopular
// truth that "too busy to reply" is really a ranking of how much the
// other person matters. The sting lands on the final word.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "You're not too busy to reply; you're just deciding how much they matter.";

// Gate guard: the sealed scorer accepts 1-200 UTF-8 characters.
const chars = [...entry].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} outside gate 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
