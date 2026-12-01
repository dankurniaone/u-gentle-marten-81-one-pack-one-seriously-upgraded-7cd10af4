// One Pack, One Seriously Upgraded Bowl.
// Writes the full upgraded recipe to /output/entry.txt (gate: 1-1000 chars).
// Miso-butter upgrade: miso depth, butter richness, crispy garlic chips,
// sweetcorn, lime acid, jammy egg. Everything measured, timed, beginner-proof.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `MISO-BUTTER BOWL, one pack chicken ramen, 12 min.

BROTH: 350 ml water, 1 tbsp miso, quarter of the seasoning packet, 1 tsp soy. Stir miso in off the boil.
PORK: fry 100 g minced pork, 1 crushed garlic clove, 4 minutes on medium-high until browned.
GARLIC CHIPS: fry 2 sliced garlic cloves in 1 tbsp oil, 1 minute, pale gold. Pull while pale, they darken off heat.
NOODLES + CORN: boil noodles 2 minutes, 40 g frozen sweetcorn in the last minute. Drain, keep 120 ml water.
EGG: lower egg into boiling water, 6.5 minutes, ice water 2 minutes. Peel, halve.
BUILD: noodles in bowl, pour broth over, stir in 15 g butter until melted. Top with pork, egg halves, corn, garlic chips, 1 spring onion, 1 red chilli, half a lime squeezed over.
VARIATIONS: veggie: 100 g mushrooms, fry dry 3 minutes until their water is gone, then oil. Hotter: 1 tsp chilli oil in the broth.
TIPS: garlic burns in seconds and turns bitter, pull it pale. Undercook noodles 30 seconds. Eat in 5 minutes or they go soft.`;

mkdirSync("/output", { recursive: true });
if (RECIPE.length < 1 || RECIPE.length > 1000) throw new Error(`recipe is ${RECIPE.length} chars, gate is 1-1000`);
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} chars to /output/entry.txt`);
