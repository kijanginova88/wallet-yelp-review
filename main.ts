import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Joke structure: a two-star Yelp review told from the wallet's point of view.
// The grievances escalate from clutter (receipts) to a 2 a.m. impulse buy,
// then land on the closing pun about being sat on. Keep the review to one
// line, as the bounty requires, and preserve its wording exactly.
const line =
  "★★☆☆☆ Service was warm, mostly butt: stuffed with receipts, tapped at 2 a.m. for a $43 candle, emergency $20 folded behind loyalty cards like decor. Would not be sat on again.";

const DEFAULT_OUTPUT_DIR = "/output";
const ENTRY_FILENAME = "entry.txt";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, ENTRY_FILENAME), line, "utf8");
console.log(line);
