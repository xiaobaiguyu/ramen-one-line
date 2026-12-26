// One line, at most 200 characters: recipe for the perfect bowl of ramen.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "Simmer pork bones, ginger and scallion 6 hours; season soy, mirin, " +
  "sesame oil; boil fresh ramen 90 seconds; top chashu, ajitama egg, " +
  "nori; trick: finish with black garlic oil.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
