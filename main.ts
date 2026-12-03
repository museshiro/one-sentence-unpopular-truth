import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, one unpopular truth — written verbatim, no trailing newline,
// so the file holds exactly the line and nothing else.
const LINE =
  "You check your phone not because you care what's there but because you can't stand the quiet in your own head.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
