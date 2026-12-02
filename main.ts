// Smoky Miso-Butter Fried Rice — make.fun entry.
// Writes the recipe text to /output/entry.txt (gate: 1..1000 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `SMOKY MISO-BUTTER FRIED RICE
RICE: 2 cups cold day-old jasmine. SAUCE, whisked: 1 tbsp light soy, 1 tsp dark soy, 1 tbsp mirin, 1 tsp miso, 1 tsp gochujang, 1 tsp sesame oil, 1/2 tsp sugar. PROTEIN: 150g chicken thigh, diced. VEG: 1/2 cup peas, 2 spring onions. EGG: 2, beaten. AROMATICS: 3 garlic, 1 tsp ginger, 1 chilli, minced.
1. Wok HIGH till smoking; 1 tbsp oil, fry chicken 2 min till brown. Remove.
2. Medium-high, aromatics 30 sec, egg in, stir 45 sec into ribbons. Remove.
3. Melt 1 tbsp butter, add rice, press flat, leave 90 sec till the base crackles, smoky.
4. Sauce round the wok edge, toss on HIGH 2 min.
5. Chicken, egg back; peas, onions in; toss 1 min. Serve.
VARIATIONS: Kimchi spam: 150g spam + 1/2 cup kimchi for the chicken, skip miso. Green veggie: mushrooms + edamame for chicken, extra 1 tsp miso.
TIPS: Day-old rice only; fresh rice clumps. Sauce round the edge, never on rice — grains fry, not soak. One uncrowded layer; a packed wok steams, a smoking wok chars.`;

const text = RECIPE.trim();
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry length ${text.length} outside 1..1000`);
}
// The brief requires every part present: amounts for sauce, protein,
// vegetables, egg and aromatics, steps with times and heat, two variation
// ideas, and three tips. Refuse a truncated recipe instead of shipping it.
const REQUIRED = ["RICE:", "SAUCE", "PROTEIN:", "VEG:", "EGG:", "AROMATICS:", "VARIATIONS:", "TIPS:"];
for (const part of REQUIRED) {
  if (!text.includes(part)) throw new Error(`recipe is missing ${part}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote /output/entry.txt (${text.length} chars)`);
