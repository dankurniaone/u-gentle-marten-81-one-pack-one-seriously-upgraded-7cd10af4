// One Pack, One Seriously Upgraded Bowl.
// Writes the full upgraded recipe to /output/entry.txt (gate: 1-1000 chars).
// Tantan-style upgrade: sesame paste, chilli oil, black vinegar, browned pork,
// bok choy, a 6.5-minute egg. Everything measured, timed, beginner-proof.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `TANTAN-STYLE BOWL - one pack chicken ramen, 12 minutes.

BROTH: 350 ml water, half the seasoning packet, 1 tbsp sesame paste, 1 tsp chilli oil, 1 tsp black vinegar. Stir the paste into the hot broth until smooth.
PORK: fry 100 g minced pork with 1 crushed garlic clove and 1 tsp soy sauce, 4 minutes on medium-high, until browned at the edges.
NOODLES + VEG: boil the noodles 2 minutes, add 2 bok choy leaves for the last 1 minute. Drain, keep 120 ml of the cooking water.
EGG: one egg, boiled 6.5 minutes, peeled and halved.
BUILD: noodles in the bowl, pour over the broth, top with pork, egg halves, 1 sliced spring onion, 1 tsp toasted sesame seeds and 1 tsp chilli crisp.
VARIATIONS: veggie - swap pork for 100 g sliced mushrooms fried the same way. Extra heat - add 1 tsp ground Sichuan pepper to the pork.
TIPS: undercook the noodles 30 seconds so they finish in the broth. Keep only 120 ml water or the broth turns thin. Rest the bowl 1 minute before eating so the sesame settles.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} chars to /output/entry.txt`);
