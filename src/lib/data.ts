export interface Ingredient {
  name: string;
  amount: number | null;
  unit: string;
  category: string;
  groceryKey: string;
  optional?: boolean;
  note?: string;
}

export interface Nutrition {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface Recipe {
  id: string;
  number: number;
  emoji: string;
  name: string;
  description: string;
  portions: number;
  nutrition: Nutrition;
  tags: string[];
  ingredients: Ingredient[];
  steps: string[];
  tips: string;
}

export interface GroceryItem {
  name: string;
  amount: number | null;
  unit: string;
  category: string;
  groceryKey: string;
  optional: boolean;
  note: string | null;
  recipes: string[];
}

export type GroceryList = Record<string, GroceryItem[]>;

export const CATEGORIES = {
  PRODUCE:    'produce',
  MEAT:       'meat',
  GRAINS:     'grains',
  CANNED:     'canned-goods',
  CONDIMENTS: 'condiments',
  OILS:       'oils',
  SPICES:     'spices',
  NUTS_SEEDS: 'nuts-seeds',
  STOCK:      'stock',
  PANTRY:     'pantry',
} as const;

const C = CATEGORIES;

export const recipes: Recipe[] = [
  {
    id: 'med', number: 1, emoji: '🌿',
    name: 'Mediterranean Lemon Herb Chicken',
    description: 'Juicy chicken braised with lemon, garlic, herbs, zucchini and cherry tomatoes — light, fragrant and deeply satisfying over fluffy rice.',
    portions: 7,
    nutrition: { kcal: 675, protein: 47, carbs: 87, fat: 12 },
    tags: ['chicken', 'mediterranean', 'braised'],
    ingredients: [
      { name: 'Jasmine rice (dry)',         amount: 560,  unit: 'g',      category: C.GRAINS,     groceryKey: 'jasmine-rice' },
      { name: 'Chicken breast',             amount: 1120, unit: 'g',      category: C.MEAT,       groceryKey: 'chicken-breast',            note: 'diced 2 cm' },
      { name: 'Zucchini',                   amount: 3.5,  unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'zucchini',                  note: 'diced' },
      { name: 'Cherry tomatoes',            amount: 700,  unit: 'g',      category: C.PRODUCE,    groceryKey: 'cherry-tomatoes',           note: 'halved' },
      { name: 'Red onion',                  amount: 3.5,  unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'red-onion',                 note: 'small, sliced' },
      { name: 'Garlic',                     amount: 10.5, unit: 'cloves', category: C.PRODUCE,    groceryKey: 'garlic' },
      { name: 'Lemon',                      amount: 3.5,  unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'lemon',                     note: 'zested & juiced; extra wedges for serving' },
      { name: 'Dried oregano',              amount: 3.5,  unit: 'tsp',    category: C.SPICES,     groceryKey: 'dried-oregano' },
      { name: 'Dried thyme',                amount: 1.8,  unit: 'tsp',    category: C.SPICES,     groceryKey: 'dried-thyme' },
      { name: 'Ground cumin',               amount: 1.8,  unit: 'tsp',    category: C.SPICES,     groceryKey: 'ground-cumin' },
      { name: 'Smoked paprika',             amount: 1.8,  unit: 'tsp',    category: C.SPICES,     groceryKey: 'smoked-paprika' },
      { name: 'Olive oil',                  amount: 3.5,  unit: 'tbsp',   category: C.OILS,       groceryKey: 'olive-oil' },
      { name: 'Chicken stock (low sodium)', amount: 525,  unit: 'ml',     category: C.STOCK,      groceryKey: 'chicken-stock-low-sodium' },
      { name: 'Fresh parsley',              amount: 10.5, unit: 'tbsp',   category: C.PRODUCE,    groceryKey: 'fresh-parsley',             note: 'chopped' },
    ],
    steps: [
      'Cook rice: Rinse 560 g jasmine rice until water runs clear. Cook per package instructions. Fluff and keep warm.',
      'Season chicken: Toss 1120 g diced chicken with oregano, thyme, cumin, paprika, salt & pepper, and half the lemon zest.',
      'Sear chicken: Heat olive oil in a wide pan on high. Sear chicken 2 min undisturbed, flip, 2 more min until golden. Remove and set aside.',
      'Onion & garlic: Same pan, medium heat. Cook onion 2 min. Add garlic, stir 30 sec.',
      'Add vegetables: Add zucchini, cook 2 min. Add cherry tomatoes and press lightly to release their juices.',
      'Braise: Return chicken. Pour in stock and lemon juice. Simmer uncovered 8–10 min until sauce reduces and chicken is cooked through.',
      'Serve: Adjust seasoning. Serve over rice, scatter parsley, finish with lemon wedge.',
    ],
    tips: "Don't over-stir tomatoes — some should stay whole. A fresh lemon squeeze before serving lifts the dish. Swap parsley for basil or mint.",
  },
  {
    id: 'kp', number: 2, emoji: '🌶',
    name: 'Hot Kung Pao Chicken',
    description: 'A fiery, restaurant-style Kung Pao with crunchy peanuts, bell pepper and zucchini in a bold savory sauce.',
    portions: 7,
    nutrition: { kcal: 747, protein: 49, carbs: 85, fat: 14 },
    tags: ['chicken', 'chinese', 'spicy', 'stir-fry'],
    ingredients: [
      { name: 'Jasmine rice (dry)',         amount: 560,  unit: 'g',      category: C.GRAINS,     groceryKey: 'jasmine-rice' },
      { name: 'Chicken breast',             amount: 1120, unit: 'g',      category: C.MEAT,       groceryKey: 'chicken-breast',            note: 'diced 2 cm' },
      { name: 'Red bell pepper',            amount: 3.5,  unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'red-bell-pepper',           note: 'diced' },
      { name: 'Zucchini',                   amount: 3.5,  unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'zucchini',                  note: 'diced' },
      { name: 'Garlic',                     amount: 10.5, unit: 'cloves', category: C.PRODUCE,    groceryKey: 'garlic' },
      { name: 'Fresh ginger',               amount: 3.5,  unit: 'tbsp',   category: C.PRODUCE,    groceryKey: 'fresh-ginger',              note: 'grated' },
      { name: 'Dried red chillies',         amount: 28,   unit: 'pcs',    category: C.SPICES,     groceryKey: 'dried-red-chillies',        note: 'whole' },
      { name: 'Unsalted roasted peanuts',   amount: 105,  unit: 'g',      category: C.NUTS_SEEDS, groceryKey: 'unsalted-roasted-peanuts' },
      { name: 'Spring onions',              amount: 10.5, unit: 'stalks', category: C.PRODUCE,    groceryKey: 'spring-onions',             note: 'sliced' },
      { name: 'Low-sodium soy sauce',       amount: 7,    unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'soy-sauce-low-sodium' },
      { name: 'Dark soy sauce',             amount: 3.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'dark-soy-sauce' },
      { name: 'Soy sauce',                  amount: 3.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'soy-sauce',                 note: 'for marinade' },
      { name: 'Rice vinegar',               amount: 3.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'rice-vinegar' },
      { name: 'Sesame oil',                 amount: 3.5,  unit: 'tsp',    category: C.OILS,       groceryKey: 'sesame-oil' },
      { name: 'Cornstarch',                 amount: 7,    unit: 'tsp',    category: C.PANTRY,     groceryKey: 'cornstarch',                note: '3.5 tsp for marinade + 3.5 tsp for sauce' },
    ],
    steps: [
      'Marinate chicken: Toss 1120 g diced chicken with cornstarch and soy sauce. Set aside 10 min.',
      'Cook rice: Rinse, cook per instructions. Fluff, keep warm.',
      'Make sauce: Whisk low-sodium soy, dark soy, rice vinegar, sesame oil, cornstarch and water until smooth.',
      'Sear chicken: Wok on high heat until smoking. Sear chicken 2 min undisturbed, stir, 2 more min. Remove and set aside.',
      'Chillies & aromatics: Stir-fry 28 dried chillies 30 sec until smoky. Add garlic and ginger, stir-fry 30 sec.',
      'Stir-fry veg: Add bell pepper and zucchini, stir-fry 3 min until just tender.',
      'Combine: Return chicken, pour sauce over, toss well. Cook 1–2 min until thickened. Add peanuts and spring onions.',
      'Serve: Over rice. Extra spring onions and peanuts on top if desired.',
    ],
    tips: "Dark soy adds colour and depth. Press chillies with a spatula for more heat. Don't skip the marinade — it transforms the texture.",
  },
  {
    id: 'kor', number: 3, emoji: '🇰🇷',
    name: 'Korean-Style Chicken & Broccoli Bowl',
    description: 'Tender chicken in a bold Korean-inspired sauce with miso, tomato paste & chili — crisp broccoli & vegetables over steamed rice.',
    portions: 7,
    nutrition: { kcal: 706, protein: 48, carbs: 86, fat: 11 },
    tags: ['chicken', 'korean', 'stir-fry'],
    ingredients: [
      { name: 'Jasmine rice (dry)',         amount: 560,  unit: 'g',      category: C.GRAINS,     groceryKey: 'jasmine-rice' },
      { name: 'Chicken breast',             amount: 1120, unit: 'g',      category: C.MEAT,       groceryKey: 'chicken-breast',            note: 'diced 2 cm' },
      { name: 'Broccoli florets',           amount: 700,  unit: 'g',      category: C.PRODUCE,    groceryKey: 'broccoli' },
      { name: 'Zucchini',                   amount: 3.5,  unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'zucchini',                  note: 'diced' },
      { name: 'Shiitake mushrooms',         amount: 350,  unit: 'g',      category: C.PRODUCE,    groceryKey: 'shiitake-mushrooms',        note: 'sliced' },
      { name: 'Garlic',                     amount: 10.5, unit: 'cloves', category: C.PRODUCE,    groceryKey: 'garlic' },
      { name: 'Fresh ginger',               amount: 3.5,  unit: 'tbsp',   category: C.PRODUCE,    groceryKey: 'fresh-ginger',              note: 'grated' },
      { name: 'Miso paste',                 amount: 3.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'miso-paste',                note: 'white (milder) or red (bolder)' },
      { name: 'Tomato paste',               amount: 3.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'tomato-paste' },
      { name: 'Chili flakes',               amount: 1.8,  unit: 'tsp',    category: C.SPICES,     groceryKey: 'chili-flakes' },
      { name: 'Low-sodium soy sauce',       amount: 7,    unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'soy-sauce-low-sodium' },
      { name: 'Rice vinegar',               amount: 3.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'rice-vinegar' },
      { name: 'Sesame oil',                 amount: 3.5,  unit: 'tsp',    category: C.OILS,       groceryKey: 'sesame-oil' },
      { name: 'Cornstarch',                 amount: 3.5,  unit: 'tsp',    category: C.PANTRY,     groceryKey: 'cornstarch' },
      { name: 'Spring onions',              amount: 7,    unit: 'stalks', category: C.PRODUCE,    groceryKey: 'spring-onions',             note: 'sliced' },
      { name: 'Sesame seeds',               amount: 3.5,  unit: 'tsp',    category: C.NUTS_SEEDS, groceryKey: 'sesame-seeds' },
    ],
    steps: [
      'Cook rice: Rinse, cook per instructions. Fluff, keep warm.',
      'Make sauce: Whisk miso paste, tomato paste, chili flakes, soy sauce, rice vinegar, sesame oil, cornstarch and water until smooth.',
      'Sear chicken: High heat wok. Sear 2 min undisturbed, stir, 2 more min until golden. Remove and set aside.',
      'Aromatics & mushrooms: Stir-fry garlic and ginger 30 sec. Add shiitake, cook 2 min until golden.',
      'Vegetables: Add zucchini and broccoli, stir-fry 3–4 min. Broccoli should be bright green and just tender.',
      'Combine & sauce: Return chicken, pour sauce over, toss. Cook 1–2 min until sauce thickens and coats everything.',
      'Serve: Over rice, garnish with spring onions and sesame seeds.',
    ],
    tips: "Pat chicken dry for a better sear. Don't overcook broccoli. Keeps well for 2 days in the fridge.",
  },
  {
    id: 'beef', number: 4, emoji: '🥩',
    name: 'Asian Beef & Bok Choy Rice Bowl',
    description: 'A lean, flavourful bowl with ginger-garlic beef, crisp bok choy, and fluffy jasmine rice — all under 680 kcal.',
    portions: 7,
    nutrition: { kcal: 623, protein: 43, carbs: 84, fat: 13 },
    tags: ['beef', 'asian', 'stir-fry'],
    ingredients: [
      { name: 'Jasmine rice (dry)',         amount: 560,  unit: 'g',      category: C.GRAINS,     groceryKey: 'jasmine-rice' },
      { name: 'Extra-lean ground beef',     amount: 1050, unit: 'g',      category: C.MEAT,       groceryKey: 'ground-beef',               note: '≤5% fat' },
      { name: 'Bok choy',                   amount: 875,  unit: 'g',      category: C.PRODUCE,    groceryKey: 'bok-choy',                  note: 'halved or quartered' },
      { name: 'Carrot',                     amount: 350,  unit: 'g',      category: C.PRODUCE,    groceryKey: 'carrot',                    note: 'julienned' },
      { name: 'Red bell pepper',            amount: 350,  unit: 'g',      category: C.PRODUCE,    groceryKey: 'red-bell-pepper',           note: 'sliced' },
      { name: 'Garlic',                     amount: 10.5, unit: 'cloves', category: C.PRODUCE,    groceryKey: 'garlic' },
      { name: 'Fresh ginger',               amount: 3.5,  unit: 'tbsp',   category: C.PRODUCE,    groceryKey: 'fresh-ginger',              note: 'grated' },
      { name: 'Low-sodium soy sauce',       amount: 10.5, unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'soy-sauce-low-sodium' },
      { name: 'Rice vinegar',               amount: 3.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'rice-vinegar' },
      { name: 'Sesame oil',                 amount: 3.5,  unit: 'tsp',    category: C.OILS,       groceryKey: 'sesame-oil' },
      { name: 'Cornstarch',                 amount: 3.5,  unit: 'tsp',    category: C.PANTRY,     groceryKey: 'cornstarch' },
      { name: 'Chili flakes',               amount: 1.8,  unit: 'tsp',    category: C.SPICES,     groceryKey: 'chili-flakes',              optional: true },
      { name: 'Spring onions',              amount: 7,    unit: 'stalks', category: C.PRODUCE,    groceryKey: 'spring-onions',             note: 'sliced' },
      { name: 'Sesame seeds',               amount: 3.5,  unit: 'tsp',    category: C.NUTS_SEEDS, groceryKey: 'sesame-seeds' },
    ],
    steps: [
      'Cook rice: Rinse until clear. Cook (1:1.5 rice-to-water). Fluff, keep warm.',
      'Mix sauce: Whisk soy sauce, rice vinegar, sesame oil and cornstarch until cornstarch dissolves.',
      'Brown beef: High heat wok. Add 1050 g ground beef, breaking apart with a spatula, until browned with no pink.',
      'Aromatics: Push beef aside. Stir-fry garlic and ginger 30 sec until fragrant, then mix into beef.',
      'Stir-fry veg: Add carrot and bell pepper, stir-fry 2 min. Add bok choy stems and chili flakes, cook 2 more min.',
      'Finish: Add bok choy leafy tops and pour sauce over. Toss and cook 1–2 min until sauce thickens.',
      'Serve: Over rice. Garnish with spring onions and sesame seeds.',
    ],
    tips: 'Add leafy bok choy tops in the last minute only. Add a soft-boiled egg for extra protein (+70 kcal). Use tamari for gluten-free.',
  },
  {
    id: 'moroccan', number: 5, emoji: '🫙',
    name: 'Moroccan Chicken Chickpea',
    description: 'Diced chicken breast braised with chickpeas, crushed tomatoes, harissa, cumin and preserved lemon — bold North African warmth over fluffy rice.',
    portions: 7,
    nutrition: { kcal: 710, protein: 50, carbs: 85, fat: 9 },
    tags: ['chicken', 'moroccan', 'braised'],
    ingredients: [
      { name: 'Jasmine rice (dry)',         amount: 525,  unit: 'g',      category: C.GRAINS,     groceryKey: 'jasmine-rice' },
      { name: 'Chicken breast',             amount: 1010, unit: 'g',      category: C.MEAT,       groceryKey: 'chicken-breast',            note: 'diced 2 cm' },
      { name: 'Chickpeas (canned)',         amount: 420,  unit: 'g',      category: C.CANNED,     groceryKey: 'chickpeas-canned',          note: 'drained & rinsed (~1.5 × 400 g cans)' },
      { name: 'Crushed tomatoes (canned)',  amount: 700,  unit: 'g',      category: C.CANNED,     groceryKey: 'crushed-tomatoes-canned' },
      { name: 'Red onion',                  amount: 3,    unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'red-onion',                 note: 'medium, sliced' },
      { name: 'Garlic',                     amount: 10,   unit: 'cloves', category: C.PRODUCE,    groceryKey: 'garlic' },
      { name: 'Harissa paste',              amount: 3.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'harissa-paste' },
      { name: 'Tomato paste',               amount: 2,    unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'tomato-paste' },
      { name: 'Ground cumin',               amount: 2,    unit: 'tsp',    category: C.SPICES,     groceryKey: 'ground-cumin' },
      { name: 'Smoked paprika',             amount: 1.5,  unit: 'tsp',    category: C.SPICES,     groceryKey: 'smoked-paprika' },
      { name: 'Turmeric',                   amount: 1,    unit: 'tsp',    category: C.SPICES,     groceryKey: 'turmeric' },
      { name: 'Olive oil',                  amount: 1.5,  unit: 'tbsp',   category: C.OILS,       groceryKey: 'olive-oil' },
      { name: 'Chicken stock (low sodium)', amount: 400,  unit: 'ml',     category: C.STOCK,      groceryKey: 'chicken-stock-low-sodium' },
      { name: 'Lemon',                      amount: 2,    unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'lemon',                     note: 'zested & juiced' },
      { name: 'Fresh cilantro',             amount: 1,    unit: 'bunch',  category: C.PRODUCE,    groceryKey: 'fresh-cilantro',            note: 'large bunch, chopped' },
    ],
    steps: [
      'Cook rice: Rinse 525 g jasmine rice until clear. Cook per package instructions. Fluff and keep warm.',
      'Season chicken: Toss 1010 g diced chicken with cumin, smoked paprika, turmeric, salt & pepper.',
      'Sear chicken: Heat olive oil over high heat. Sear chicken 2 min, flip, 2 more min until golden. Remove and set aside.',
      'Cook onion & garlic: Same pan, medium heat. Cook onion 3 min. Add garlic and harissa paste, stir 1 min.',
      'Build the sauce: Add tomato paste, stir 30 sec. Add crushed tomatoes, chicken stock, and lemon juice.',
      'Braise: Return chicken. Add chickpeas. Simmer uncovered 12–15 min until sauce thickens and chicken is cooked through.',
      'Serve: Serve over rice, scatter fresh cilantro and finish with lemon zest.',
    ],
    tips: 'Harissa varies in heat — start with 2.5 tbsp if you prefer milder. Chickpeas absorb flavour as they sit, so leftovers taste even better.',
  },
  {
    id: 'thai', number: 6, emoji: '🌱',
    name: 'Thai Basil Ground Chicken',
    description: 'Restaurant-style Thai basil stir-fry with ground chicken breast, green beans, bell pepper and a bold fish sauce–oyster sauce glaze.',
    portions: 7,
    nutrition: { kcal: 695, protein: 53, carbs: 78, fat: 14 },
    tags: ['chicken', 'thai', 'stir-fry'],
    ingredients: [
      { name: 'Jasmine rice (dry)',         amount: 595,  unit: 'g',      category: C.GRAINS,     groceryKey: 'jasmine-rice' },
      { name: 'Ground chicken breast',      amount: 1190, unit: 'g',      category: C.MEAT,       groceryKey: 'ground-chicken' },
      { name: 'Green beans',               amount: 350,  unit: 'g',      category: C.PRODUCE,    groceryKey: 'green-beans',               note: 'trimmed' },
      { name: 'Red bell pepper',            amount: 350,  unit: 'g',      category: C.PRODUCE,    groceryKey: 'red-bell-pepper',           note: 'diced (~2 peppers)' },
      { name: 'Garlic',                     amount: 12,   unit: 'cloves', category: C.PRODUCE,    groceryKey: 'garlic' },
      { name: 'Dried red chillies',         amount: 7,    unit: 'pcs',    category: C.SPICES,     groceryKey: 'dried-red-chillies',        note: 'whole' },
      { name: 'Fish sauce',                 amount: 3.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'fish-sauce' },
      { name: 'Oyster sauce',               amount: 3.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'oyster-sauce' },
      { name: 'Low-sodium soy sauce',       amount: 3.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'soy-sauce-low-sodium' },
      { name: 'Sesame oil',                 amount: 3.5,  unit: 'tsp',    category: C.OILS,       groceryKey: 'sesame-oil' },
      { name: 'Sugar',                      amount: 1.5,  unit: 'tbsp',   category: C.PANTRY,     groceryKey: 'sugar' },
      { name: 'Neutral oil',                amount: 3,    unit: 'tbsp',   category: C.OILS,       groceryKey: 'neutral-oil',               note: 'vegetable, sunflower, etc.' },
      { name: 'Fresh Thai basil',           amount: 40,   unit: 'g',      category: C.PRODUCE,    groceryKey: 'fresh-thai-basil',          note: 'large bunch; add off heat' },
      { name: 'Spring onions',              amount: 7,    unit: 'stalks', category: C.PRODUCE,    groceryKey: 'spring-onions',             note: 'sliced' },
      { name: 'Lime',                       amount: 3,    unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'lime',                      note: 'juiced' },
    ],
    steps: [
      'Cook rice: Rinse 595 g jasmine rice. Cook per package instructions. Fluff and keep warm.',
      'Make the sauce: Mix fish sauce, oyster sauce, soy sauce, sesame oil and sugar in a small bowl.',
      'Fry chillies & garlic: Heat neutral oil in a wok over high heat. Add dried chillies 20 sec. Add garlic 30 sec.',
      'Cook chicken: Add ground chicken breast, breaking it up with a spatula. Cook 4–5 min until browned through.',
      'Add vegetables: Add green beans and bell pepper. Stir-fry 2–3 min until just tender.',
      'Sauce & basil: Pour sauce over, toss well 1 min. Remove from heat and fold in Thai basil.',
      'Serve: Over rice. Garnish with spring onions and a squeeze of lime.',
    ],
    tips: "Thai basil is key — add it off the heat. For extra heat, crush the dried chillies before adding. Don't skip the lime.",
  },
  {
    id: 'peruvian', number: 7, emoji: '🫙',
    name: 'Peruvian Green Sauce Chicken',
    description: 'Diced chicken breast in a vibrant aji verde-style sauce — jalapeño, cilantro, lime and Greek yogurt — with zucchini, green beans and fluffy rice.',
    portions: 7,
    nutrition: { kcal: 685, protein: 52, carbs: 78, fat: 11 },
    tags: ['chicken', 'peruvian', 'braised'],
    ingredients: [
      { name: 'Jasmine rice (dry)',         amount: 595,  unit: 'g',      category: C.GRAINS,     groceryKey: 'jasmine-rice' },
      { name: 'Chicken breast',             amount: 1090, unit: 'g',      category: C.MEAT,       groceryKey: 'chicken-breast',            note: 'diced 2 cm' },
      { name: 'Zucchini',                   amount: 3.5,  unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'zucchini',                  note: 'diced (~350 g)' },
      { name: 'Green beans',               amount: 350,  unit: 'g',      category: C.PRODUCE,    groceryKey: 'green-beans',               note: 'trimmed' },
      { name: 'Red onion',                  amount: 2,    unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'red-onion',                 note: 'medium, sliced' },
      { name: 'Garlic',                     amount: 12,   unit: 'cloves', category: C.PRODUCE,    groceryKey: 'garlic' },
      { name: 'Jalapeños',                  amount: 7,    unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'jalapeno',                  note: '~105 g; seeds removed for mild' },
      { name: 'Fresh cilantro',             amount: 60,   unit: 'g',      category: C.PRODUCE,    groceryKey: 'fresh-cilantro',            note: 'large bunch' },
      { name: '0% Greek yogurt',            amount: 245,  unit: 'g',      category: C.PANTRY,     groceryKey: 'greek-yogurt-0fat' },
      { name: 'Olive oil',                  amount: 2.5,  unit: 'tbsp',   category: C.OILS,       groceryKey: 'olive-oil' },
      { name: 'Lime',                       amount: 6,    unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'lime',                      note: 'juiced' },
      { name: 'Chicken stock (low sodium)', amount: 350,  unit: 'ml',     category: C.STOCK,      groceryKey: 'chicken-stock-low-sodium' },
      { name: 'Ground cumin',               amount: 2,    unit: 'tsp',    category: C.SPICES,     groceryKey: 'ground-cumin' },
    ],
    steps: [
      'Cook rice: Rinse 595 g jasmine rice until clear. Cook per package instructions. Fluff and keep warm.',
      'Make green sauce: Blend jalapeños, cilantro, half the garlic, lime juice, Greek yogurt, cumin and salt until smooth.',
      'Sear chicken: Heat olive oil over high heat. Season chicken with salt & pepper. Sear 2 min, flip, 2 more min. Remove.',
      'Cook aromatics: Same pan, medium heat. Cook red onion 2 min. Add remaining garlic and stir 30 sec.',
      'Add vegetables: Add zucchini and green beans. Stir-fry 3 min until just tender.',
      'Combine: Return chicken. Pour in stock and simmer 3 min. Reduce to low, pour green sauce over and stir gently — do not boil.',
      'Serve: Over rice. Garnish with extra cilantro and a lime wedge.',
    ],
    tips: 'Never boil the sauce after adding yogurt — keep it at a gentle warm. Remove jalapeño seeds entirely for mild. Sauce thickens in the fridge — loosen with stock when reheating.',
  },
  {
    id: 'cacciatore', number: 8, emoji: '🍅',
    name: 'Italian Chicken Cacciatore',
    description: 'Diced chicken breast braised in a rich tomato sauce with olives, capers, bell pepper, white wine and fragrant herbs — a rustic Italian classic.',
    portions: 7,
    nutrition: { kcal: 683, protein: 48, carbs: 74, fat: 11 },
    tags: ['chicken', 'italian', 'braised'],
    ingredients: [
      { name: 'Jasmine rice (dry)',         amount: 525,  unit: 'g',      category: C.GRAINS,     groceryKey: 'jasmine-rice' },
      { name: 'Chicken breast',             amount: 1090, unit: 'g',      category: C.MEAT,       groceryKey: 'chicken-breast',            note: 'diced 2 cm' },
      { name: 'Crushed tomatoes (canned)',  amount: 700,  unit: 'g',      category: C.CANNED,     groceryKey: 'crushed-tomatoes-canned' },
      { name: 'Red bell pepper',            amount: 3.5,  unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'red-bell-pepper',           note: 'sliced (~525 g)' },
      { name: 'Red onion',                  amount: 3,    unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'red-onion',                 note: 'medium, sliced' },
      { name: 'Garlic',                     amount: 12,   unit: 'cloves', category: C.PRODUCE,    groceryKey: 'garlic' },
      { name: 'Black olives (pitted)',      amount: 80,   unit: 'g',      category: C.CANNED,     groceryKey: 'black-olives-pitted',       note: 'halved' },
      { name: 'Capers',                     amount: 3.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'capers',                    note: 'drained (~35 g)' },
      { name: 'Dry white wine',             amount: 140,  unit: 'ml',     category: C.PANTRY,     groceryKey: 'dry-white-wine' },
      { name: 'Tomato paste',               amount: 2.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'tomato-paste' },
      { name: 'Olive oil',                  amount: 2,    unit: 'tbsp',   category: C.OILS,       groceryKey: 'olive-oil' },
      { name: 'Chicken stock (low sodium)', amount: 350,  unit: 'ml',     category: C.STOCK,      groceryKey: 'chicken-stock-low-sodium' },
      { name: 'Dried oregano',              amount: 2,    unit: 'tsp',    category: C.SPICES,     groceryKey: 'dried-oregano' },
      { name: 'Fresh parsley or basil',     amount: 1,    unit: 'bunch',  category: C.PRODUCE,    groceryKey: 'fresh-parsley',             note: 'for serving' },
    ],
    steps: [
      'Cook rice: Rinse 525 g jasmine rice until clear. Cook per package instructions. Fluff and keep warm.',
      'Sear chicken: Season 1090 g diced chicken with salt, pepper and oregano. Heat olive oil over high heat. Sear 2 min, flip, 2 more min. Remove.',
      'Cook onion & garlic: Same pan, medium heat. Cook onion 3 min. Add garlic and stir 30 sec.',
      'Peppers & paste: Add bell pepper and cook 3 min. Stir in tomato paste and cook 1 min.',
      'Deglaze: Pour in white wine and let it bubble 2 min, scraping up bits from the bottom.',
      'Braise: Add crushed tomatoes, chicken stock, olives and capers. Return chicken. Simmer uncovered 12–15 min.',
      'Serve: Adjust seasoning. Serve over rice and scatter fresh parsley or basil.',
    ],
    tips: 'Capers and olives are already salty — taste before adding extra salt. The sauce gets better the next day. Substitute white wine with extra chicken stock if preferred.',
  },
  {
    id: 'miso-beef', number: 9, emoji: '🥢',
    name: 'Japanese Miso Ginger Beef',
    description: 'Extra-lean ground beef in a rich miso-ginger-mirin glaze with broccoli, edamame and carrot — umami-packed and deeply satisfying over fluffy rice.',
    portions: 7,
    nutrition: { kcal: 703, protein: 36, carbs: 82, fat: 14 },
    tags: ['beef', 'japanese', 'stir-fry'],
    ingredients: [
      { name: 'Jasmine rice (dry)',         amount: 555,  unit: 'g',      category: C.GRAINS,     groceryKey: 'jasmine-rice' },
      { name: 'Extra-lean ground beef',     amount: 1060, unit: 'g',      category: C.MEAT,       groceryKey: 'ground-beef',               note: '≤5% fat' },
      { name: 'Broccoli florets',           amount: 490,  unit: 'g',      category: C.PRODUCE,    groceryKey: 'broccoli' },
      { name: 'Edamame (shelled)',          amount: 230,  unit: 'g',      category: C.PRODUCE,    groceryKey: 'edamame-shelled',           note: 'fresh or frozen' },
      { name: 'Carrot',                     amount: 245,  unit: 'g',      category: C.PRODUCE,    groceryKey: 'carrot',                    note: 'julienned' },
      { name: 'Garlic',                     amount: 12,   unit: 'cloves', category: C.PRODUCE,    groceryKey: 'garlic' },
      { name: 'Fresh ginger',               amount: 4,    unit: 'tbsp',   category: C.PRODUCE,    groceryKey: 'fresh-ginger',              note: 'grated (~60 g)' },
      { name: 'Miso paste',                 amount: 4.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'miso-paste',                note: 'white (milder) or red (bolder)' },
      { name: 'Mirin',                      amount: 3.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'mirin' },
      { name: 'Low-sodium soy sauce',       amount: 4.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'soy-sauce-low-sodium' },
      { name: 'Rice vinegar',               amount: 2.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'rice-vinegar' },
      { name: 'Sesame oil',                 amount: 3.5,  unit: 'tsp',    category: C.OILS,       groceryKey: 'sesame-oil' },
      { name: 'Neutral oil',                amount: 1.5,  unit: 'tbsp',   category: C.OILS,       groceryKey: 'neutral-oil',               note: 'for cooking' },
      { name: 'Cornstarch',                 amount: 3.5,  unit: 'tsp',    category: C.PANTRY,     groceryKey: 'cornstarch' },
      { name: 'Spring onions',              amount: 7,    unit: 'stalks', category: C.PRODUCE,    groceryKey: 'spring-onions',             note: 'sliced' },
      { name: 'Sesame seeds',               amount: 2.5,  unit: 'tsp',    category: C.NUTS_SEEDS, groceryKey: 'sesame-seeds' },
    ],
    steps: [
      'Cook rice: Rinse 555 g jasmine rice until clear. Cook per package instructions. Fluff and keep warm.',
      'Make sauce: Whisk miso paste, mirin, soy sauce, rice vinegar, sesame oil and cornstarch until smooth.',
      'Brown beef: Heat neutral oil in a wok over high heat. Add 1060 g ground beef; cook until browned, breaking apart.',
      'Add aromatics: Push beef aside. Add garlic and ginger, stir-fry 30 sec, then mix into beef.',
      'Stir-fry vegetables: Add carrot 2 min. Add broccoli 3 min. Add edamame and toss 1 min to heat through.',
      'Sauce: Pour sauce over everything and toss well. Cook 1–2 min until thickened and coats everything.',
      'Serve: Over rice. Garnish with spring onions and sesame seeds.',
    ],
    tips: "White miso gives a milder, sweeter glaze; red miso is deeper and saltier. Frozen edamame is fine, just thaw before adding. Don't overcook the broccoli.",
  },
  {
    id: 'vietnamese-cod', number: 10, emoji: '🐟',
    name: 'Vietnamese Ginger Cod Bowl',
    description: 'Pan-seared cod in a fragrant ginger-fish sauce-lime glaze with bok choy, carrot and edamame — light, aromatic and deeply satisfying.',
    portions: 7,
    nutrition: { kcal: 705, protein: 38, carbs: 87, fat: 13 },
    tags: ['fish', 'vietnamese', 'stir-fry', 'gluten-free-friendly'],
    ingredients: [
      { name: 'Jasmine rice (dry)',         amount: 665,  unit: 'g',      category: C.GRAINS,     groceryKey: 'jasmine-rice' },
      { name: 'Cod fillet',                 amount: 1330, unit: 'g',      category: C.MEAT,       groceryKey: 'cod-fillet',                note: 'cut into 4–5 cm chunks' },
      { name: 'Bok choy',                   amount: 560,  unit: 'g',      category: C.PRODUCE,    groceryKey: 'bok-choy',                  note: 'halved or quartered' },
      { name: 'Carrot',                     amount: 280,  unit: 'g',      category: C.PRODUCE,    groceryKey: 'carrot',                    note: 'julienned' },
      { name: 'Edamame (shelled)',          amount: 210,  unit: 'g',      category: C.PRODUCE,    groceryKey: 'edamame-shelled',           note: 'fresh or frozen' },
      { name: 'Garlic',                     amount: 12,   unit: 'cloves', category: C.PRODUCE,    groceryKey: 'garlic' },
      { name: 'Fresh ginger',               amount: 4.5,  unit: 'tbsp',   category: C.PRODUCE,    groceryKey: 'fresh-ginger',              note: 'grated (~70 g)' },
      { name: 'Fish sauce',                 amount: 3.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'fish-sauce' },
      { name: 'Low-sodium soy sauce',       amount: 3.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'soy-sauce-low-sodium' },
      { name: 'Sesame oil',                 amount: 5,    unit: 'tsp',    category: C.OILS,       groceryKey: 'sesame-oil' },
      { name: 'Neutral oil',                amount: 3,    unit: 'tbsp',   category: C.OILS,       groceryKey: 'neutral-oil',               note: 'for cooking' },
      { name: 'Lime',                       amount: 4,    unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'lime',                      note: 'juiced' },
      { name: 'Spring onions',              amount: 7,    unit: 'stalks', category: C.PRODUCE,    groceryKey: 'spring-onions',             note: 'sliced' },
      { name: 'Sesame seeds',               amount: 2.5,  unit: 'tsp',    category: C.NUTS_SEEDS, groceryKey: 'sesame-seeds' },
      { name: 'Sugar',                      amount: 1,    unit: 'tbsp',   category: C.PANTRY,     groceryKey: 'sugar' },
      { name: 'Cornstarch',                 amount: 2.5,  unit: 'tsp',    category: C.PANTRY,     groceryKey: 'cornstarch',                note: 'for lightly coating cod' },
    ],
    steps: [
      'Cook rice: Rinse 665 g jasmine rice. Cook per package instructions. Fluff and keep warm.',
      'Make glaze: Whisk fish sauce, soy sauce, sesame oil, lime juice and sugar in a small bowl.',
      'Coat cod: Pat 1330 g cod chunks dry. Dust lightly with cornstarch, salt and pepper.',
      'Sear cod: Heat neutral oil in a wide non-stick pan over high heat. Sear cod 2 min, flip gently 1–2 more min. Remove.',
      'Aromatics: Same pan, medium heat. Add garlic and ginger, stir-fry 30 sec.',
      'Vegetables: Add carrot 2 min. Add bok choy stems 2 min. Add edamame 1 min. Add bok choy leafy tops 1 min.',
      'Combine: Return cod to pan. Pour glaze over and toss very gently. Cook 30 sec.',
      'Serve: Over rice. Garnish with spring onions and sesame seeds. Add an extra squeeze of lime.',
    ],
    tips: "Pat cod completely dry before coating — moisture is the enemy of a good sear. Handle cod gently; it flakes easily. Frozen edamame works perfectly.",
  },
  {
    id: 'moroccan-cod', number: 11, emoji: '🫙',
    name: 'Moroccan Chermoula Cod',
    description: 'Cod fillets marinated in vibrant chermoula — cilantro, cumin, smoked paprika, lemon and garlic — pan-seared then braised with chickpeas and crushed tomatoes.',
    portions: 7,
    nutrition: { kcal: 695, protein: 36, carbs: 96, fat: 9 },
    tags: ['fish', 'moroccan', 'braised'],
    ingredients: [
      { name: 'Jasmine rice (dry)',         amount: 630,  unit: 'g',      category: C.GRAINS,     groceryKey: 'jasmine-rice' },
      { name: 'Cod fillet',                 amount: 1190, unit: 'g',      category: C.MEAT,       groceryKey: 'cod-fillet',                note: 'large chunks (~170 g per portion)' },
      { name: 'Chickpeas (canned)',         amount: 420,  unit: 'g',      category: C.CANNED,     groceryKey: 'chickpeas-canned',          note: 'drained & rinsed' },
      { name: 'Crushed tomatoes (canned)',  amount: 600,  unit: 'g',      category: C.CANNED,     groceryKey: 'crushed-tomatoes-canned' },
      { name: 'Red onion',                  amount: 3,    unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'red-onion',                 note: 'medium, sliced' },
      { name: 'Garlic',                     amount: 12,   unit: 'cloves', category: C.PRODUCE,    groceryKey: 'garlic' },
      { name: 'Fresh cilantro',             amount: 60,   unit: 'g',      category: C.PRODUCE,    groceryKey: 'fresh-cilantro',            note: 'half for chermoula, half for serving' },
      { name: 'Lemon',                      amount: 3,    unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'lemon',                     note: 'zested & juiced' },
      { name: 'Olive oil',                  amount: 4,    unit: 'tbsp',   category: C.OILS,       groceryKey: 'olive-oil',                 note: 'split between chermoula and cooking' },
      { name: 'Ground cumin',               amount: 2.5,  unit: 'tsp',    category: C.SPICES,     groceryKey: 'ground-cumin' },
      { name: 'Smoked paprika',             amount: 2,    unit: 'tsp',    category: C.SPICES,     groceryKey: 'smoked-paprika' },
      { name: 'Ground coriander',           amount: 1.5,  unit: 'tsp',    category: C.SPICES,     groceryKey: 'ground-coriander' },
      { name: 'Chili flakes',               amount: 1,    unit: 'tsp',    category: C.SPICES,     groceryKey: 'chili-flakes',              optional: true },
      { name: 'Chicken stock (low sodium)', amount: 300,  unit: 'ml',     category: C.STOCK,      groceryKey: 'chicken-stock-low-sodium' },
      { name: 'Spring onions',              amount: 5,    unit: 'stalks', category: C.PRODUCE,    groceryKey: 'spring-onions',             note: 'sliced, for serving' },
    ],
    steps: [
      'Cook rice: Rinse 630 g jasmine rice. Cook per package instructions. Fluff and keep warm.',
      'Make chermoula: Blend/finely chop half the cilantro with half the garlic, lemon zest, half the lemon juice, cumin, paprika, coriander, chili flakes, 2 tbsp olive oil and salt.',
      'Marinate cod: Coat 1190 g cod chunks with chermoula. Set aside 10–15 min.',
      'Sear cod: Heat 1 tbsp olive oil in a wide pan over high heat. Sear cod 2 min per side until golden. Remove carefully.',
      'Cook onion & garlic: Same pan with 1 tbsp olive oil. Cook onion 3 min. Add remaining garlic and stir 30 sec.',
      'Build sauce: Add crushed tomatoes, remaining lemon juice and stock. Simmer. Add chickpeas and cook 5 min.',
      'Finish: Gently nestle cod into the sauce. Simmer 4–5 min until just cooked through.',
      'Serve: Over rice. Scatter remaining fresh cilantro and spring onions.',
    ],
    tips: "Don't rush the sear on the cod — a golden crust keeps it from falling apart. The chermoula marinade is also great on chicken or shrimp.",
  },
  {
    id: 'chile-con-carne', number: 12, emoji: '🌶',
    name: 'Spicy Chile Con Carne',
    description: 'Bold, smoky ground beef chili with kidney beans, dried chili, crushed tomatoes and bell pepper — slow-simmered until rich and deeply spiced.',
    portions: 7,
    nutrition: { kcal: 691, protein: 38, carbs: 90, fat: 10 },
    tags: ['beef', 'mexican', 'spicy', 'braised'],
    ingredients: [
      { name: 'Jasmine rice (dry)',         amount: 540,  unit: 'g',      category: C.GRAINS,     groceryKey: 'jasmine-rice' },
      { name: 'Extra-lean ground beef',     amount: 1065, unit: 'g',      category: C.MEAT,       groceryKey: 'ground-beef',               note: '≤5% fat' },
      { name: 'Kidney beans (canned)',      amount: 480,  unit: 'g',      category: C.CANNED,     groceryKey: 'kidney-beans-canned',       note: 'drained & rinsed' },
      { name: 'Crushed tomatoes (canned)',  amount: 700,  unit: 'g',      category: C.CANNED,     groceryKey: 'crushed-tomatoes-canned' },
      { name: 'Tomato paste',               amount: 3.5,  unit: 'tbsp',   category: C.CONDIMENTS, groceryKey: 'tomato-paste' },
      { name: 'Red onion',                  amount: 3,    unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'red-onion',                 note: 'medium, diced' },
      { name: 'Garlic',                     amount: 12,   unit: 'cloves', category: C.PRODUCE,    groceryKey: 'garlic' },
      { name: 'Red bell pepper',            amount: 2,    unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'red-bell-pepper',           note: 'diced (~350 g)' },
      { name: 'Dried chili',                amount: 7,    unit: 'pcs',    category: C.SPICES,     groceryKey: 'dried-chili',               note: 'adjust to heat preference' },
      { name: 'Beef stock (low sodium)',    amount: 350,  unit: 'ml',     category: C.STOCK,      groceryKey: 'beef-stock-low-sodium' },
      { name: 'Olive oil',                  amount: 1.5,  unit: 'tbsp',   category: C.OILS,       groceryKey: 'olive-oil' },
      { name: 'Chili powder',               amount: 2.5,  unit: 'tsp',    category: C.SPICES,     groceryKey: 'chili-powder' },
      { name: 'Ground cumin',               amount: 2,    unit: 'tsp',    category: C.SPICES,     groceryKey: 'ground-cumin' },
      { name: 'Smoked paprika',             amount: 2,    unit: 'tsp',    category: C.SPICES,     groceryKey: 'smoked-paprika' },
      { name: 'Dried oregano',              amount: 1,    unit: 'tsp',    category: C.SPICES,     groceryKey: 'dried-oregano' },
      { name: 'Cayenne pepper',             amount: 0.5,  unit: 'tsp',    category: C.SPICES,     groceryKey: 'cayenne-pepper',            optional: true },
      { name: 'Spring onions',              amount: 5,    unit: 'stalks', category: C.PRODUCE,    groceryKey: 'spring-onions',             note: 'sliced, for serving' },
      { name: 'Fresh cilantro',             amount: 20,   unit: 'g',      category: C.PRODUCE,    groceryKey: 'fresh-cilantro',            note: 'for serving' },
      { name: 'Lime',                       amount: 3,    unit: 'pcs',    category: C.PRODUCE,    groceryKey: 'lime',                      note: 'juiced, for serving' },
    ],
    steps: [
      'Cook rice: Rinse 540 g jasmine rice. Cook per package instructions. Fluff and keep warm.',
      'Brown beef: Heat olive oil in a large heavy pan over high heat. Add 1065 g ground beef; cook until well browned.',
      'Add aromatics: Push beef aside. Add onion and cook 3 min. Add garlic, stir 30 sec.',
      'Spices & paste: Add chili powder, cumin, paprika, oregano and cayenne. Stir 1 min. Add tomato paste and stir 1 more min.',
      'Build the chili: Add dried chili, crushed tomatoes and beef stock. Stir well.',
      'Simmer: Bring to a boil, then reduce to a gentle simmer. Add kidney beans. Cook uncovered 20–25 min until thick.',
      'Serve: Taste and adjust seasoning. Serve over rice with spring onions, cilantro and a squeeze of lime.',
    ],
    tips: "Don't skip the browning step — it's where all the depth comes from. Start with 5 dried chilis for medium heat. The chili always tastes better the next day.",
  },
];

export function generateGroceryList(recipeIds: string[] = recipes.map(r => r.id)): GroceryList {
  const selected = recipes.filter(r => recipeIds.includes(r.id));
  const merged: Record<string, GroceryItem> = {};

  for (const recipe of selected) {
    for (const ing of recipe.ingredients) {
      const key = `${ing.groceryKey}__${ing.unit}`;
      if (!merged[key]) {
        merged[key] = {
          name:       ing.name,
          amount:     ing.amount,
          unit:       ing.unit,
          category:   ing.category,
          groceryKey: ing.groceryKey,
          optional:   ing.optional ?? false,
          note:       ing.note ?? null,
          recipes:    [recipe.id],
        };
      } else {
        if (typeof ing.amount === 'number' && typeof merged[key].amount === 'number') {
          merged[key].amount = (merged[key].amount as number) + ing.amount;
        }
        merged[key].recipes.push(recipe.id);
      }
    }
  }

  const grouped: GroceryList = {};
  for (const item of Object.values(merged)) {
    if (!grouped[item.category]) grouped[item.category] = [];
    grouped[item.category].push(item);
  }
  for (const cat of Object.keys(grouped)) {
    grouped[cat].sort((a, b) => a.name.localeCompare(b.name));
  }
  return grouped;
}
