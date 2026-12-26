import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence: the lie you tell yourself every night.
// The vow escalates — dawn, exercise, meal-prep, matching socks, a
// savings plan — then collapses into toast in bed at 1 a.m. The timestamp convicts.
// Within the 240-character limit.
const line =
  "Tomorrow I'll wake at dawn, exercise, meal-prep, and become someone with matching socks and a savings plan — vows made nightly by a person eating toast in bed at 1 a.m.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n");
