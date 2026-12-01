// One Pack, One Seriously Upgraded Bowl — make.fun entry.
// Writes one upgraded instant-noodle recipe (1-1000 chars)
// to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 1000;

const RECIPE = `MISO-PEANUT CHICKEN RAMEN (1 pack)
Base: 1 pack chicken instant noodles + sachet, 500 ml water.
Broth: 1 tbsp white miso, 1 tbsp peanut butter, 1 tsp chilli crisp, 1 tsp rice vinegar, 1/2 lime, juiced.
Protein: 100 g chicken thigh, sliced, in 1 tsp soy sauce + 1/2 tsp cornflour.
Veg: 1 handful spinach, 2 spring onions, 1 grated carrot.
Egg: 1 egg, 6.5 min, halved. Top: 1 tsp sesame, 1 tsp crispy garlic.
1. Boil egg 6.5 min; cool, peel.
2. Fry chicken on high 2 min; set aside.
3. Boil water; whisk in sachet, miso, peanut butter, 1 min.
4. Add noodles, 2.5 min medium-high; spinach, carrot in last 30 sec.
5. Off heat, add vinegar and lime. Pour into a warm bowl; top with chicken, egg and the rest.
Variations: (a) Spicy tomato: 2 tbsp tomato paste + pinch sugar for the miso. (b) Veggie: 100 g mushrooms + 1 tbsp butter for the chicken.
Tips: 1. Noodles 30 sec short of packet time. 2. Acid goes in off heat. 3. Warm bowl, eat at once: noodles go soggy in 5 min.`;

if (RECIPE.length < 1 || RECIPE.length > MAX_CHARS) {
  throw new Error(
    `recipe is ${RECIPE.length} characters, must be 1-${MAX_CHARS}`,
  );
}
if (!RECIPE.trim()) {
  throw new Error("recipe is only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
