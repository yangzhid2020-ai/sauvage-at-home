// Sauvage at Home: One DIY Recipe — entry program.
// Writes the entry's DIY recipe to entry.txt in the output directory.
// The recipe rebuilds the Dior Sauvage architecture from its public notes:
// bergamot on top, Sichuan pepper / lavender / star anise in the heart,
// ambroxan and vanilla at the base — with drops, maceration, dilution and
// safety notes a home blender can follow at a kitchen table.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const recipe = readFileSync(join(here, "recipe.txt"), "utf8");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote entry.txt (${recipe.length} chars)`);
