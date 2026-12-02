// One Pound, One Perfect Banana Cake — make.fun entry.
// Writes one original classic banana cake recipe to
// /output/entry.txt. The recipe is built on one pound each
// of flour, butter, sugar, eggs and very ripe bananas, every
// amount in pounds and grams, with ordered mixing and baking
// steps, two variations and three fail-proof tips. The text
// is 985 characters, inside the gate's 1-1000 range.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_PATH = "/output/entry.txt";
const MAX_CODE_POINTS = 1000;

const RECIPE = `ONE-POUND BANANA CAKE
Oven 180C (350F). Butter and flour a 23cm tin.
Cream 1 lb (454g) soft butter + 1 lb (454g) sugar 4 min until pale. Beat in 1 lb (454g) eggs (about 8), one at a time. Mash 1 lb (454g) very ripe bananas, skins black, lumpy. Fold in 1 lb (454g) flour with 2 tsp baking powder and salt, then banana; stop when no flour shows.
Bake 55-65 min until deep gold, skewer clean. Cool 15 min in tin, then a rack.
Crumb dense, buttery, damp; smells of caramelised banana; banana taste deep, toffee-like.
Variations: 1) Chocolate: 100g dark-chocolate chunks folded through half the batter. 2) Spiced crumble: 50g brown sugar + 30g flour + 30g cold butter rubbed to crumbs with cinnamon on top.
Tips: 1) Moist crumb: use bananas ripe enough to smell sweet through the skin; underripe bakes dry. 2) Even rise: cream a full 4 min; don't open the oven before 45 min or the middle sinks. 3) Banana flavour: mash, don't blend, so lumps melt into sticky banana pockets in every slice.`;

// Count Unicode code points, not UTF-16 units, so the gate's
// 1-1000 limit is measured the same way the grader measures it.
function countCodePoints(text) {
  return [...text].length;
}

// Gate check, done before writing: the recipe must be non-blank
// UTF-8 text of 1-1000 Unicode code points, name all five
// one-pound ingredients with pounds and grams, and carry the
// oven temperature, the bake time and all three tips.
function validateRecipe(recipe) {
  if (recipe.trim().length === 0) {
    throw new Error("Recipe must not be blank.");
  }
  const count = countCodePoints(recipe);
  if (count < 1 || count > MAX_CODE_POINTS) {
    throw new Error(
      `Recipe must be 1-${MAX_CODE_POINTS} Unicode code points, got ${count}.`,
    );
  }
  const pounds = recipe.match(/1 lb \(454g\)/g) ?? [];
  if (pounds.length !== 5) {
    throw new Error(
      `Recipe must name five 1 lb (454g) ingredients, got ${pounds.length}.`,
    );
  }
  for (const need of ["180C", "55-65 min", "Moist crumb", "Even rise", "Banana flavour"]) {
    if (!recipe.includes(need)) {
      throw new Error(`Recipe is missing required text: ${need}.`);
    }
  }
}

validateRecipe(RECIPE);
mkdirSync("/output", { recursive: true });
writeFileSync(ENTRY_PATH, RECIPE, "utf8");
