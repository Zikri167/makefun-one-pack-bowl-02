import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Laksa-Lite Coconut Lime
1 pack chicken noodles 85 g, 1/2 sachet.
Soup: 350 ml water, 100 ml coconut milk, 1 tsp curry paste, 1 tsp oil, 1 tsp fish sauce, 1 tsp brown sugar, 10 ml lime juice off heat.
Add: 80 g frozen shrimp (thaw 5 min cold water), 60 g sliced mushrooms, 50 g pak choi, 40 g sprouts, 1 egg.
Top: 1 tbsp fried onions, 1 tbsp crushed peanuts, 1 tsp chilli crisp, 1 tbsp coriander, 1 lime wedge.
Cook, 1 pan: 1) Boil egg high 6 min 30 s, chill 1 min in water, peel, halve. 2) Mushrooms medium-high 2 min golden-edged, paste 30 s fragrant. 3) Liquids + 1/2 sachet; simmer medium 2 min. 4) Noodles, stems 2 min; shrimp 90 s pink; leaves, sprouts 20 s. 5) Off heat lime juice; bowl up, egg + top.
Variations: 1) 80 g firm tofu cubes seared 3 min for shrimp. 2) Dry: drain, toss 2 tbsp broth + top.
Tips: 1) Pull noodles 30 s early; carryover keeps bite, never soggy. 2) Warm bowl, exact soup: rich not thin. 3) Lime + chilli last; taste first, extra sachet only if dull.`;

const REQUIRED = [
  "85 g",
  "350 ml",
  "100 ml",
  "80 g frozen shrimp",
  "60 g sliced mushrooms",
  "50 g pak choi",
  "40 g sprouts",
  "6 min 30 s",
  "1 tbsp fried onions",
  "Variations:",
  "Tips:",
];

function validate(text: string): void {
  const len = [...text].length;
  if (len < 1 || len > 1000) throw new Error(`length out of range: ${len}`);
  if (!text.trim()) throw new Error("text is only whitespace");
  for (const needle of REQUIRED) {
    if (!text.includes(needle)) throw new Error(`missing required section: ${needle}`);
  }
  if (/[^\x00-\x7F]/.test(text)) throw new Error("text is not pure ASCII");
  if (text.endsWith("\n")) throw new Error("trailing newline not allowed");
}

validate(RECIPE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
