import { mkdirSync, writeFileSync } from "node:fs";

// The line: name the fault (a null cart total), the fix (null-check it),
// and let the 4:58 timestamp convey the Friday panic — no filler, no slogan.
const line =
  "fix: null-check the cart total that crashed checkout at 4:58";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
