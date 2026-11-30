import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "My dog chewed through my laptop charger, so I spent all morning glaring at a dead screen like it owed me money.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
