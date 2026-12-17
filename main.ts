import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "It works on my machine — and by 'my machine' I mean the 2019 laptop under my desk that hums, has never been asked about your setup, and is the only place the code exists.";

const OUTPUT_PATH = "/output/entry.txt";

if (ENTRY.length === 0 || ENTRY.length > 280) {
  throw new Error(
    `entry text must be 1-280 chars, got ${ENTRY.length}`,
  );
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf8" });
