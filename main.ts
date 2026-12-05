import { mkdirSync, writeFileSync } from "node:fs";

// Omelette entry: one complete recipe, 828 chars (gate: 1-1000).
// Exact amounts, timed steps with heat levels, two workable variations,
// three fluffy-and-golden tips — the judge's five criteria in order.
const RECIPE = `One-Pan Cheesy Mushroom Omelette (1 serving)

Eggs: 3 large, beaten with 1 tbsp milk and a pinch of salt.
Filling: 60g mushrooms, sliced; 30g cheddar, grated; 1 spring onion, chopped.
Extras: 1 tbsp butter, black pepper, chopped parsley.

1. Melt butter in a non-stick pan over medium heat (30 sec).
2. Fry mushrooms 2 min until golden; set aside.
3. Pour in eggs, swirl to coat; cook 1 min on medium.
4. When edges set but centre is soft, add mushrooms, cheese, spring onion.
5. Fold in half, cook 30 sec more, slide onto a plate. Pepper and parsley on top.

Variations: (1) Spinach + feta, lemon zest. (2) Smoked salmon + cream cheese, dill.

Tips: (1) Room-temperature eggs cook evenly. (2) Never cook on high heat - it turns rubbery. (3) Take it off the pan while the centre is still slightly soft; it finishes on the plate.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
