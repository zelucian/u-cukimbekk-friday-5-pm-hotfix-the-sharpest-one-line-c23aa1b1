import { mkdirSync, writeFileSync } from "node:fs";

// Sharpness means naming the exact failure without wandering into backstory.
// Here the culprit was a missing total that slipped through and broke checkout.
// The remedy stays tiny: guard the value before it can poison the payment flow.
// Two minutes remained before the weekend, so brevity itself became the safeguard.
// One sentence carries blame, cure, and deadline together, leaving nothing spare.
const line =
  "fix: null-check the cart total that crashed checkout at 4:58";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
