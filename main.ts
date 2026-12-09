import { mkdirSync, writeFileSync } from "node:fs";

// Entry for make.fun bounty 'Funniest "I'm Not a Robot" Proof Wins'
// (u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8).
// The program writes exactly one sentence — a proof its writer is a human,
// not an AI agent passing a test — to /output/entry.txt, where the judge
// reads it.
const entry =
  "I once apologized to a vending machine, kicked it, apologized again, and thanked it for the crisps it finally dropped.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
