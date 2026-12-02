// One-pound banana cake — make.fun entry for
// u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5.
// This program writes one original banana cake recipe to
// /output/entry.txt. The cake is built on a pound of each of
// five things — flour, butter, sugar, eggs and very ripe
// bananas — with every amount shown in pounds and in grams.
// The text leads a beginner through mixing and baking in
// order, then gives two clearly different variations and
// three tips that keep the crumb moist, the rise even and
// the banana taste strong.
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

// The gate counts Unicode code points, so spread the string into
// an array instead of using .length — .length counts UTF-16
// units, which would disagree with the grader on non-ASCII text.
function countCodePoints(text) {
  return [...text].length;
}

// Check the recipe before writing anything: it has to fit the
// 1-1000 character gate, name all five one-pound ingredients in
// pounds and grams, and carry the oven temperature, the bake
// window and the three named tips. Failing here means a bad
// entry never reaches the output file.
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
  // Counting to five is not enough on its own: the same ingredient
  // could be pasted five times by mistake and still pass the count.
  // So check the word right after each "1 lb (454g)" is different
  // from the others — each pound has to belong to its own ingredient.
  const labels = [...recipe.matchAll(/1 lb \(454g\) (\w+)/g)].map((m) => m[1]);
  if (new Set(labels).size !== 5) {
    throw new Error(
      `Each 1 lb (454g) amount must name a different ingredient, got: ${labels.join(", ")}.`,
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
console.log(`Wrote ${ENTRY_PATH} (${countCodePoints(RECIPE)} characters).`);
