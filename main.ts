import { mkdirSync, writeFileSync } from "node:fs";

// One funny line in the voice of a judgmental self-checkout machine.
const LINE =
  "Twelve yoghurts, zero meals. I scanned your whole personality. It's just dairy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
