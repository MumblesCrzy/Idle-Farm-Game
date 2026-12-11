import type { RecipeConfig } from '../types/canning';

// Initial recipe definitions for the Canning system
// Recipes are organized by complexity and unlock progression
// Prices are designed to be more profitable than selling raw ingredients

export const INITIAL_RECIPES: RecipeConfig[] = [
  // ===== SIMPLE RECIPES (Single Vegetable) =====
  // These unlock first and teach the canning system
  
  {
    id: 'canned_radish',
    name: 'Canned Radish',
    description: 'Simple preserved radish. A great way to get started with canning.',
    ingredients: [{ veggieName: 'Radish', quantity: 3 }],
    baseProcessingTime: 30, // 30 seconds
    baseSalePrice: 5, // Raw: 3 × $1 = $3, Canned: $5 (66% profit)
    experienceRequired: 5000, // Unlocks with growing experience to introduce canning
    category: 'simple'
  },
  
  {
    id: 'canned_lettuce',
    name: 'Canned Lettuce',
    description: 'Preserved lettuce hearts in brine.',
    ingredients: [{ veggieName: 'Lettuce', quantity: 3 }],
    baseProcessingTime: 35,
    baseSalePrice: 10, // Raw: 3 × $2 = $6, Canned: $10 (66% profit)
    experienceRequired: 500, // Requires canning experience
    category: 'simple'
  },
  
  {
    id: 'canned_green_beans',
    name: 'Canned Green Beans',
    description: 'Classic canned green beans, tender and flavorful.',
    ingredients: [{ veggieName: 'Green Beans', quantity: 4 }],
    baseProcessingTime: 40,
    baseSalePrice: 20, // Raw: 4 × $3 = $12, Canned: $20 (66% profit)
    experienceRequired: 1500, // Requires canning experience
    category: 'simple'
  },
  
  {
    id: 'canned_zucchini',
    name: 'Canned Zucchini',
    description: 'Sliced zucchini preserved in natural juices.',
    ingredients: [{ veggieName: 'Zucchini', quantity: 4 }],
    baseProcessingTime: 45,
    baseSalePrice: 27, // Raw: 4 × $4 = $16, Canned: $27 (68% profit)
    experienceRequired: 3000, // Requires canning experience
    category: 'simple'
  },
  
  {
    id: 'pickled_cucumbers',
    name: 'Pickled Cucumbers',
    description: 'Crispy cucumber pickles with herbs and spices.',
    ingredients: [{ veggieName: 'Cucumbers', quantity: 5 }],
    baseProcessingTime: 50,
    baseSalePrice: 42, // Raw: 5 × $5 = $25, Canned: $42 (68% profit)
    experienceRequired: 5000, // Requires canning experience
    category: 'simple'
  },
  
  // ===== INTERMEDIATE RECIPES (2-3 Ingredients) =====
  // These require multiple vegetables and offer better profits
  
  {
    id: 'garden_mix',
    name: 'Garden Mix',
    description: 'A colorful blend of radish, lettuce, and green beans.',
    ingredients: [
      { veggieName: 'Radish', quantity: 2 },
      { veggieName: 'Lettuce', quantity: 2 },
      { veggieName: 'Green Beans', quantity: 2 }
    ],
    baseProcessingTime: 60,
    baseSalePrice: 25, // Raw: 2+4+6 = $12, Canned: $25 (108% profit)
    experienceRequired: 8000, // Requires canning experience
    category: 'complex'
  },
  
  {
    id: 'summer_medley',
    name: 'Summer Medley',
    description: 'A vibrant mix of summer vegetables.',
    ingredients: [
      { veggieName: 'Zucchini', quantity: 2 },
      { veggieName: 'Cucumbers', quantity: 2 },
      { veggieName: 'Green Beans', quantity: 3 }
    ],
    baseProcessingTime: 75,
    baseSalePrice: 48, // Raw: 8+10+9 = $27, Canned: $48 (78% profit)
    experienceRequired: 12000, // Requires canning experience
    category: 'complex'
  },
  
  {
    id: 'italian_style',
    name: 'Italian Style Vegetables',
    description: 'Tomatoes, peppers, and herbs in rich sauce.',
    ingredients: [
      { veggieName: 'Tomatoes', quantity: 4 },
      { veggieName: 'Peppers', quantity: 2 },
      { veggieName: 'Zucchini', quantity: 1 }
    ],
    baseProcessingTime: 90,
    baseSalePrice: 65, // Raw: 24+14+4 = $42, Canned: $65 (55% profit)
    experienceRequired: 18000, // Requires canning experience
    category: 'complex'
  },
  
  {
    id: 'root_vegetable_mix',
    name: 'Root Vegetable Mix',
    description: 'Hearty combination of carrots, onions, and radish.',
    ingredients: [
      { veggieName: 'Carrots', quantity: 3 },
      { veggieName: 'Onions', quantity: 2 },
      { veggieName: 'Radish', quantity: 4 }
    ],
    baseProcessingTime: 85,
    baseSalePrice: 72, // Raw: 24+20+4 = $48, Canned: $72 (50% profit)
    experienceRequired: 25000, // Requires canning experience
    category: 'complex'
  },
  
  // ===== GOURMET RECIPES (3+ Ingredients) =====
  // These are late-game recipes with high requirements but excellent profits
  
  {
    id: 'farmers_pride',
    name: "Farmer's Pride",
    description: 'The ultimate vegetable medley featuring the best of the garden.',
    ingredients: [
      { veggieName: 'Tomatoes', quantity: 3 },
      { veggieName: 'Peppers', quantity: 2 },
      { veggieName: 'Carrots', quantity: 2 },
      { veggieName: 'Broccoli', quantity: 2 }
    ],
    baseProcessingTime: 120,
    baseSalePrice: 125, // Raw: 18+14+16+18 = $66, Canned: $125 (89% profit)
    experienceRequired: 35000, // Requires canning experience
    category: 'gourmet'
  },
  
  {
    id: 'harvest_festival',
    name: 'Harvest Festival',
    description: 'A celebration of the harvest with seven different vegetables.',
    ingredients: [
      { veggieName: 'Radish', quantity: 1 },
      { veggieName: 'Lettuce', quantity: 1 },
      { veggieName: 'Green Beans', quantity: 2 },
      { veggieName: 'Zucchini', quantity: 2 },
      { veggieName: 'Cucumbers', quantity: 1 },
      { veggieName: 'Tomatoes', quantity: 2 },
      { veggieName: 'Peppers', quantity: 1 }
    ],
    baseProcessingTime: 150,
    baseSalePrice: 95, // Raw: 1+2+6+8+5+12+7 = $41, Canned: $95 (132% profit)
    experienceRequired: 50000, // Requires canning experience
    category: 'gourmet'
  },
  
  {
    id: 'master_chef_special',
    name: "Master Chef's Special",
    description: 'The pinnacle of canning artistry using all ten vegetables.',
    ingredients: [
      { veggieName: 'Radish', quantity: 2 },
      { veggieName: 'Lettuce', quantity: 2 },
      { veggieName: 'Green Beans', quantity: 2 },
      { veggieName: 'Zucchini', quantity: 2 },
      { veggieName: 'Cucumbers', quantity: 2 },
      { veggieName: 'Tomatoes', quantity: 2 },
      { veggieName: 'Peppers', quantity: 2 },
      { veggieName: 'Carrots', quantity: 2 },
      { veggieName: 'Broccoli', quantity: 2 },
      { veggieName: 'Onions', quantity: 2 }
    ],
    baseProcessingTime: 300, // 5 minutes - a real commitment
    baseSalePrice: 350, // Raw: 2+4+6+8+10+12+14+16+18+20 = $110, Canned: $350 (218% profit)
    experienceRequired: 80000, // Requires canning experience
    category: 'gourmet'
  },
  
  // ===== SPECIALTY RECIPES =====
  // These unlock based on specific achievements or late-game progression
  
  {
    id: 'salsa_verde',
    name: 'Salsa Verde',
    description: 'Spicy green salsa with peppers, tomatoes, and onions.',
    ingredients: [
      { veggieName: 'Peppers', quantity: 4 },
      { veggieName: 'Tomatoes', quantity: 2 },
      { veggieName: 'Onions', quantity: 1 }
    ],
    baseProcessingTime: 75,
    baseSalePrice: 85, // Raw: 28+12+10 = $50, Canned: $85 (70% profit)
    experienceRequired: 40000, // Requires canning experience
    category: 'gourmet'
  },
  
  {
    id: 'rainbow_jar',
    name: 'Rainbow Jar',
    description: 'A beautiful display of colorful vegetables in perfect harmony.',
    ingredients: [
      { veggieName: 'Carrots', quantity: 3 },
      { veggieName: 'Broccoli', quantity: 3 },
      { veggieName: 'Peppers', quantity: 2 }
    ],
    baseProcessingTime: 100,
    baseSalePrice: 110, // Raw: 24+27+14 = $65, Canned: $110 (69% profit)
    experienceRequired: 60000, // Requires canning experience
    category: 'gourmet'
  },
  
  // ===== HONEY RECIPES =====
  // Special recipes that require honey from the bee system
  // Organized by tier from simple to ultimate recipes
  
  // TIER 1: SIMPLE HONEY ADD-ONS
  {
    id: 'honey_radish_medley',
    name: 'Honey Radish Medley',
    description: 'Tender radishes preserved in golden honey brine.',
    ingredients: [{ veggieName: 'Radish', quantity: 6 }],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier1',
    baseProcessingTime: 50,
    baseSalePrice: 35,
    honeyCollectedRequired: 3,
    experienceRequired: 8000,
    category: 'simple'
  },
  {
    id: 'sweet_pickled_cucumbers',
    name: 'Sweet Pickled Cucumbers',
    description: 'Crispy pickles with a delightful golden honey sweetness.',
    ingredients: [{ veggieName: 'Cucumbers', quantity: 5 }],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier1',
    baseProcessingTime: 60,
    baseSalePrice: 65,
    honeyCollectedRequired: 5,
    experienceRequired: 10000,
    category: 'simple'
  },
  {
    id: 'honey_glazed_carrots',
    name: 'Honey-Glazed Carrots',
    description: 'Sweet glazed carrots with rich golden honey coating.',
    ingredients: [{ veggieName: 'Carrots', quantity: 4 }],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier1',
    baseProcessingTime: 55,
    baseSalePrice: 55,
    honeyCollectedRequired: 5,
    experienceRequired: 10000,
    category: 'simple'
  },
  
  // TIER 2: HONEY MIX RECIPES
  {
    id: 'honey_garden_mix',
    name: 'Honey Garden Mix',
    description: 'Classic garden blend elevated with honey sweetness.',
    ingredients: [
      { veggieName: 'Radish', quantity: 2 },
      { veggieName: 'Lettuce', quantity: 2 },
      { veggieName: 'Green Beans', quantity: 3 }
    ],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier2',
    baseProcessingTime: 75,
    baseSalePrice: 48,
    honeyCollectedRequired: 15,
    experienceRequired: 15000,
    category: 'complex'
  },
  {
    id: 'spiced_honey_zucchini',
    name: 'Spiced Honey Zucchini',
    description: 'Zucchini and peppers in sweet honey marinade.',
    ingredients: [
      { veggieName: 'Zucchini', quantity: 3 },
      { veggieName: 'Peppers', quantity: 2 }
    ],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier2',
    baseProcessingTime: 80,
    baseSalePrice: 70,
    honeyCollectedRequired: 15,
    experienceRequired: 18000,
    category: 'complex'
  },
  {
    id: 'sweet_summer_blend',
    name: 'Sweet Summer Blend',
    description: 'Summer vegetables kissed with golden honey.',
    ingredients: [
      { veggieName: 'Cucumbers', quantity: 2 },
      { veggieName: 'Tomatoes', quantity: 2 },
      { veggieName: 'Green Beans', quantity: 2 }
    ],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier2',
    baseProcessingTime: 85,
    baseSalePrice: 75,
    honeyCollectedRequired: 20,
    experienceRequired: 20000,
    category: 'complex'
  },
  
  // TIER 3: SAVORY HONEY PRESERVES
  {
    id: 'amber_harvest_preserve',
    name: 'Amber Harvest Preserve',
    description: 'Rich root vegetables preserved in amber honey glaze.',
    ingredients: [
      { veggieName: 'Onions', quantity: 3 },
      { veggieName: 'Carrots', quantity: 3 }
    ],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier3',
    baseProcessingTime: 100,
    baseSalePrice: 120,
    honeyCollectedRequired: 30,
    experienceRequired: 28000,
    category: 'complex'
  },
  {
    id: 'honey_pepper_relish',
    name: 'Honey Pepper Relish',
    description: 'Spicy peppers and tomatoes balanced with sweet honey.',
    ingredients: [
      { veggieName: 'Peppers', quantity: 4 },
      { veggieName: 'Tomatoes', quantity: 3 }
    ],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier3',
    baseProcessingTime: 95,
    baseSalePrice: 130,
    honeyCollectedRequired: 30,
    experienceRequired: 28000,
    category: 'complex'
  },
  {
    id: 'golden_root_medley',
    name: 'Golden Root Medley',
    description: 'Earthy roots enhanced with golden honey essence.',
    ingredients: [
      { veggieName: 'Carrots', quantity: 2 },
      { veggieName: 'Radish', quantity: 3 },
      { veggieName: 'Onions', quantity: 2 }
    ],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier3',
    baseProcessingTime: 105,
    baseSalePrice: 125,
    honeyCollectedRequired: 35,
    experienceRequired: 30000,
    category: 'gourmet'
  },
  
  // TIER 4: SHOWCASE HONEY RECIPES
  {
    id: 'golden_veggie_medley',
    name: 'Golden Veggie Medley',
    description: 'A stunning display of premium vegetables glazed in honey.',
    ingredients: [
      { veggieName: 'Broccoli', quantity: 2 },
      { veggieName: 'Peppers', quantity: 2 },
      { veggieName: 'Tomatoes', quantity: 2 },
      { veggieName: 'Onions', quantity: 2 }
    ],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier4',
    baseProcessingTime: 130,
    baseSalePrice: 185,
    honeyCollectedRequired: 50,
    experienceRequired: 40000,
    category: 'gourmet'
  },
  {
    id: 'royal_root_reserve',
    name: 'Royal Root Reserve',
    description: 'A royal combination of root vegetables in honey preserve.',
    ingredients: [
      { veggieName: 'Radish', quantity: 3 },
      { veggieName: 'Carrots', quantity: 3 },
      { veggieName: 'Onions', quantity: 3 }
    ],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier4',
    baseProcessingTime: 125,
    baseSalePrice: 175,
    honeyCollectedRequired: 50,
    experienceRequired: 40000,
    category: 'gourmet'
  },
  {
    id: 'honey_harvest_supreme',
    name: 'Honey Harvest Supreme',
    description: 'Six varieties of vegetables in perfect honey harmony.',
    ingredients: [
      { veggieName: 'Lettuce', quantity: 2 },
      { veggieName: 'Green Beans', quantity: 2 },
      { veggieName: 'Cucumbers', quantity: 2 },
      { veggieName: 'Tomatoes', quantity: 2 },
      { veggieName: 'Broccoli', quantity: 2 }
    ],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier4',
    baseProcessingTime: 140,
    baseSalePrice: 195,
    honeyCollectedRequired: 60,
    experienceRequired: 45000,
    category: 'gourmet'
  },
  {
    id: 'golden_honey_elixir',
    name: 'Golden Honey Elixir',
    description: 'A precious preserve made with rare Golden Honey.',
    ingredients: [
      { veggieName: 'Carrots', quantity: 3 },
      { veggieName: 'Tomatoes', quantity: 3 }
    ],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier4',
    baseProcessingTime: 90,
    baseSalePrice: 200,
    honeyCollectedRequired: 40,
    experienceRequired: 35000,
    category: 'gourmet'
  },
  
  // TIER 5: ULTIMATE HONEY RECIPES
  {
    id: 'beekeepers_pride',
    name: "Beekeeper's Pride",
    description: 'The ultimate honey recipe: all vegetables bathed in double honey glaze.',
    ingredients: [
      { veggieName: 'Radish', quantity: 2 },
      { veggieName: 'Lettuce', quantity: 2 },
      { veggieName: 'Green Beans', quantity: 2 },
      { veggieName: 'Zucchini', quantity: 2 },
      { veggieName: 'Cucumbers', quantity: 2 },
      { veggieName: 'Tomatoes', quantity: 2 },
      { veggieName: 'Peppers', quantity: 2 },
      { veggieName: 'Carrots', quantity: 2 },
      { veggieName: 'Broccoli', quantity: 2 },
      { veggieName: 'Onions', quantity: 2 }
    ],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier5',
    baseProcessingTime: 240,
    baseSalePrice: 500,
    honeyCollectedRequired: 100,
    experienceRequired: 80000,
    category: 'gourmet'
  },
  {
    id: 'canners_cocoa_honey',
    name: "Canner's Cocoa (Honey Edition)",
    description: 'Rich cocoa infused with sweet honey - a masterful creation that grants bonus experience.',
    ingredients: [],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier5',
    baseProcessingTime: 120,
    baseSalePrice: 250,
    honeyCollectedRequired: 75,
    experienceRequired: 60000,
    requiredAchievementId: 'canners_cocoa', // Requires the Christmas event achievement
    category: 'gourmet'
  },
  {
    id: 'golden_garden_treasure',
    name: 'Golden Garden Treasure',
    description: 'The finest vegetables preserved in pure Golden Honey.',
    ingredients: [
      { veggieName: 'Broccoli', quantity: 3 },
      { veggieName: 'Peppers', quantity: 3 },
      { veggieName: 'Carrots', quantity: 3 }
    ],
    honeyRequirement: { regular: 0, golden: 2 },
    tier: 'tier5',
    baseProcessingTime: 150,
    baseSalePrice: 350,
    honeyCollectedRequired: 80,
    experienceRequired: 70000,
    category: 'gourmet'
  },

  // ===== HONEY JARS (Honey Jars, a Bees tab upgrade) =====
  // Honey alone, no vegetables. The Canner leaves them to the player, so it never spends the
  // honey saved for hives and upgrades.
  {
    id: 'jar_of_honey',
    name: 'Jar of Honey',
    description: 'Wildflower honey, straight from the hive into the jar.',
    ingredients: [],
    honeyRequirement: { regular: 10, golden: 0 },
    baseProcessingTime: 45,
    baseSalePrice: 250,
    experienceRequired: 0,
    requiredBeeUpgrade: 'honey_jars',
    category: 'simple'
  },
  {
    id: 'jar_of_golden_honey',
    name: 'Jar of Golden Honey',
    description: 'Rare Golden Honey, jarred to shine on the shelf.',
    ingredients: [],
    honeyRequirement: { regular: 0, golden: 5 },
    baseProcessingTime: 90,
    baseSalePrice: 750,
    experienceRequired: 0,
    requiredBeeUpgrade: 'honey_jars',
    category: 'simple'
  },

  // ===== CELLAR RECIPES (Preservers Guild) =====
  // Appear once a Preserver buys Cellar Recipes, then unlock with canning experience.
  // Vegetables only: fruit belongs to the Growers. Long batches with a little more margin.

  {
    id: 'cellar_dilly_beans',
    name: "Dilly Beans",
    description: "Crisp green beans pickled with dill and garlic.",
    ingredients: [
      { veggieName: 'Green Beans', quantity: 6 },
      { veggieName: 'Cucumbers', quantity: 2 }
    ],
    baseProcessingTime: 90,
    baseSalePrice: 60,
    experienceRequired: 20000,
    requiredGuildUpgrade: 'preservers_cellar_recipes',
    category: 'simple'
  },
  {
    id: 'cellar_bread_butter_pickles',
    name: "Bread and Butter Pickles",
    description: "Sweet, tangy cucumber slices with onion.",
    ingredients: [
      { veggieName: 'Cucumbers', quantity: 6 },
      { veggieName: 'Onions', quantity: 2 }
    ],
    baseProcessingTime: 100,
    baseSalePrice: 105,
    experienceRequired: 24000,
    requiredGuildUpgrade: 'preservers_cellar_recipes',
    category: 'simple'
  },
  {
    id: 'cellar_zucchini_butter',
    name: "Zucchini Butter",
    description: "Zucchini cooked down slowly into a golden spread.",
    ingredients: [
      { veggieName: 'Zucchini', quantity: 8 },
      { veggieName: 'Onions', quantity: 2 }
    ],
    baseProcessingTime: 100,
    baseSalePrice: 110,
    experienceRequired: 28000,
    requiredGuildUpgrade: 'preservers_cellar_recipes',
    category: 'simple'
  },
  {
    id: 'cellar_tomato_jam',
    name: "Tomato Jam",
    description: "Sweet and savory, perfect on toast.",
    ingredients: [
      { veggieName: 'Tomatoes', quantity: 8 },
      { veggieName: 'Onions', quantity: 1 }
    ],
    baseProcessingTime: 110,
    baseSalePrice: 125,
    experienceRequired: 32000,
    requiredGuildUpgrade: 'preservers_cellar_recipes',
    category: 'simple'
  },
  {
    id: 'cellar_pepper_jelly',
    name: "Pepper Jelly",
    description: "Bright, sweet heat in a jar.",
    ingredients: [
      { veggieName: 'Peppers', quantity: 8 }
    ],
    baseProcessingTime: 120,
    baseSalePrice: 120,
    experienceRequired: 36000,
    requiredGuildUpgrade: 'preservers_cellar_recipes',
    category: 'simple'
  },
  {
    id: 'cellar_marinara',
    name: "Marinara",
    description: "A rich red sauce for the long winter.",
    ingredients: [
      { veggieName: 'Tomatoes', quantity: 6 },
      { veggieName: 'Onions', quantity: 2 },
      { veggieName: 'Peppers', quantity: 2 }
    ],
    baseProcessingTime: 120,
    baseSalePrice: 150,
    experienceRequired: 42000,
    requiredGuildUpgrade: 'preservers_cellar_recipes',
    category: 'complex'
  },
  {
    id: 'cellar_onion_marmalade',
    name: "Onion Marmalade",
    description: "Onions caramelized for hours until jammy.",
    ingredients: [
      { veggieName: 'Onions', quantity: 8 }
    ],
    baseProcessingTime: 130,
    baseSalePrice: 170,
    experienceRequired: 48000,
    requiredGuildUpgrade: 'preservers_cellar_recipes',
    category: 'simple'
  },
  {
    id: 'cellar_radish_kimchi',
    name: "Radish Kimchi",
    description: "Spicy fermented radish that gets better every week.",
    ingredients: [
      { veggieName: 'Radish', quantity: 10 },
      { veggieName: 'Onions', quantity: 2 },
      { veggieName: 'Peppers', quantity: 1 }
    ],
    baseProcessingTime: 180,
    baseSalePrice: 90,
    experienceRequired: 55000,
    requiredGuildUpgrade: 'preservers_cellar_recipes',
    category: 'complex'
  },
  {
    id: 'cellar_giardiniera',
    name: "Giardiniera",
    description: "A crunchy Italian medley of pickled vegetables.",
    ingredients: [
      { veggieName: 'Carrots', quantity: 3 },
      { veggieName: 'Peppers', quantity: 3 },
      { veggieName: 'Broccoli', quantity: 3 },
      { veggieName: 'Onions', quantity: 2 }
    ],
    baseProcessingTime: 150,
    baseSalePrice: 200,
    experienceRequired: 65000,
    requiredGuildUpgrade: 'preservers_cellar_recipes',
    category: 'complex'
  },
  {
    id: 'cellar_pantry_keepers_reserve',
    name: "Pantry Keeper's Reserve",
    description: "The Preservers' prized blend, saved for special occasions.",
    ingredients: [
      { veggieName: 'Cucumbers', quantity: 5 },
      { veggieName: 'Carrots', quantity: 5 },
      { veggieName: 'Peppers', quantity: 5 },
      { veggieName: 'Onions', quantity: 5 },
      { veggieName: 'Broccoli', quantity: 5 }
    ],
    baseProcessingTime: 420,
    baseSalePrice: 650,
    experienceRequired: 100000,
    requiredGuildUpgrade: 'preservers_cellar_recipes',
    category: 'gourmet'
  },

  // ===== FRUIT RECIPES (Fruit Cultivation, Growers Guild) =====
  // Appear once Fruit Cultivation is owned, bought as a Grower or kept from a Legacy, then unlock
  // with canning experience. Margins match the vegetable recipes: about 1.7x the raw fruit for one
  // fruit, 1.8x for mixes and 2.2x for the five-fruit Gourmet. Their Better Seeds come from the
  // fruits' average level; recipes with fruit and vegetables use the average of both.

  // ONE FRUIT
  {
    id: 'fruit_strawberry_jam',
    name: 'Strawberry Jam',
    description: 'Bright red jam, cooked down from sun-ripe berries.',
    ingredients: [{ veggieName: 'Strawberry', quantity: 3 }],
    baseProcessingTime: 45,
    baseSalePrice: 75, // Raw: 3 x $15 = $45
    experienceRequired: 10000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'simple'
  },
  {
    id: 'fruit_blueberry_preserves',
    name: 'Blueberry Preserves',
    description: 'Whole blueberries kept in their own deep purple syrup.',
    ingredients: [{ veggieName: 'Blueberry', quantity: 3 }],
    baseProcessingTime: 50,
    baseSalePrice: 125, // Raw: 3 x $25 = $75
    experienceRequired: 12000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'simple'
  },
  {
    id: 'fruit_raspberry_jam',
    name: 'Raspberry Jam',
    description: 'Tart and sweet, seeds and all.',
    ingredients: [{ veggieName: 'Raspberry', quantity: 3 }],
    baseProcessingTime: 55,
    baseSalePrice: 200, // Raw: 3 x $40 = $120
    experienceRequired: 15000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'simple'
  },
  {
    id: 'fruit_blackberry_jelly',
    name: 'Blackberry Jelly',
    description: 'Strained clear and set firm. The bramble scratches were worth it.',
    ingredients: [{ veggieName: 'Blackberry', quantity: 3 }],
    baseProcessingTime: 60,
    baseSalePrice: 325, // Raw: 3 x $65 = $195
    experienceRequired: 18000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'simple'
  },
  {
    id: 'fruit_applesauce',
    name: 'Applesauce',
    description: 'Smooth, a little cinnamon, and good with everything.',
    ingredients: [{ veggieName: 'Apple', quantity: 3 }],
    baseProcessingTime: 70,
    baseSalePrice: 500, // Raw: 3 x $100 = $300
    experienceRequired: 22000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'simple'
  },
  {
    id: 'fruit_spiced_pears',
    name: 'Spiced Pear Halves',
    description: 'Pear halves poached with cloves and a stick of cinnamon.',
    ingredients: [{ veggieName: 'Pear', quantity: 3 }],
    baseProcessingTime: 80,
    baseSalePrice: 750, // Raw: 3 x $150 = $450
    experienceRequired: 26000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'simple'
  },
  {
    id: 'fruit_peach_slices',
    name: 'Peach Slices in Syrup',
    description: 'Golden slices in light syrup, a taste of summer in midwinter.',
    ingredients: [{ veggieName: 'Peach', quantity: 3 }],
    baseProcessingTime: 90,
    baseSalePrice: 1125, // Raw: 3 x $225 = $675
    experienceRequired: 30000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'simple'
  },
  {
    id: 'fruit_plum_butter',
    name: 'Plum Butter',
    description: 'Plums cooked low and slow until thick enough to spread.',
    ingredients: [{ veggieName: 'Plum', quantity: 3 }],
    baseProcessingTime: 100,
    baseSalePrice: 1750, // Raw: 3 x $350 = $1,050
    experienceRequired: 35000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'simple'
  },
  {
    id: 'fruit_cherry_pie_filling',
    name: 'Cherry Pie Filling',
    description: 'Pitted cherries, thick and glossy, ready for a crust.',
    ingredients: [{ veggieName: 'Cherry', quantity: 3 }],
    baseProcessingTime: 110,
    baseSalePrice: 2750, // Raw: 3 x $550 = $1,650
    experienceRequired: 40000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'simple'
  },
  {
    id: 'fruit_watermelon_rind_pickles',
    name: 'Watermelon Rind Pickles',
    description: 'Nothing wasted: the rinds become sweet, crisp pickles.',
    ingredients: [{ veggieName: 'Watermelon', quantity: 3 }],
    baseProcessingTime: 120,
    baseSalePrice: 4250, // Raw: 3 x $850 = $2,550
    experienceRequired: 45000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'simple'
  },

  // FRUIT MIXES
  {
    id: 'fruit_mixed_berry_jam',
    name: 'Mixed Berry Jam',
    description: 'Every berry on the farm in one jar.',
    ingredients: [
      { veggieName: 'Strawberry', quantity: 2 },
      { veggieName: 'Blueberry', quantity: 2 },
      { veggieName: 'Raspberry', quantity: 2 },
      { veggieName: 'Blackberry', quantity: 2 }
    ],
    baseProcessingTime: 150,
    baseSalePrice: 520, // Raw: 30+50+80+130 = $290
    experienceRequired: 25000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'complex'
  },
  {
    id: 'fruit_orchard_compote',
    name: 'Orchard Compote',
    description: 'Apples, pears, peaches and plums stewed together.',
    ingredients: [
      { veggieName: 'Apple', quantity: 2 },
      { veggieName: 'Pear', quantity: 2 },
      { veggieName: 'Peach', quantity: 2 },
      { veggieName: 'Plum', quantity: 2 }
    ],
    baseProcessingTime: 180,
    baseSalePrice: 2950, // Raw: 200+300+450+700 = $1,650
    experienceRequired: 45000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'complex'
  },
  {
    id: 'fruit_summer_cocktail',
    name: 'Summer Fruit Cocktail',
    description: 'Berries, stone fruit and melon, diced and packed in juice.',
    ingredients: [
      { veggieName: 'Strawberry', quantity: 2 },
      { veggieName: 'Blueberry', quantity: 2 },
      { veggieName: 'Peach', quantity: 2 },
      { veggieName: 'Cherry', quantity: 2 },
      { veggieName: 'Watermelon', quantity: 2 }
    ],
    baseProcessingTime: 240,
    baseSalePrice: 7300, // Raw: 30+50+450+1100+1700 = $3,330
    experienceRequired: 70000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'gourmet'
  },

  // FRUIT WITH HONEY
  {
    id: 'fruit_honeyed_berry_medley',
    name: 'Honeyed Berry Medley',
    description: 'Three berries folded into golden honey.',
    ingredients: [
      { veggieName: 'Strawberry', quantity: 2 },
      { veggieName: 'Blueberry', quantity: 2 },
      { veggieName: 'Raspberry', quantity: 2 }
    ],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier2',
    baseProcessingTime: 90,
    baseSalePrice: 400, // Raw: 30+50+80 = $160, plus Golden Honey
    honeyCollectedRequired: 20,
    experienceRequired: 28000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'complex'
  },
  {
    id: 'fruit_honey_peach_preserves',
    name: 'Honey Peach Preserves',
    description: 'Peaches put up in golden honey instead of sugar.',
    ingredients: [{ veggieName: 'Peach', quantity: 3 }],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier3',
    baseProcessingTime: 100,
    baseSalePrice: 1350, // Raw: 3 x $225 = $675, plus Golden Honey
    honeyCollectedRequired: 40,
    experienceRequired: 38000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'simple'
  },
  {
    id: 'fruit_golden_cherry_conserve',
    name: 'Golden Cherry Conserve',
    description: 'Dark cherries in a golden honey glaze. Fit for a fair ribbon.',
    ingredients: [{ veggieName: 'Cherry', quantity: 3 }],
    honeyRequirement: { regular: 0, golden: 1 },
    tier: 'tier4',
    baseProcessingTime: 120,
    baseSalePrice: 3300, // Raw: 3 x $550 = $1,650, plus Golden Honey
    honeyCollectedRequired: 60,
    experienceRequired: 48000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'simple'
  },

  // FRUIT WITH VEGETABLES
  {
    id: 'fruit_apple_chutney',
    name: 'Apple Chutney',
    description: 'Apples, onions and a little pepper, sweet and sharp.',
    ingredients: [
      { veggieName: 'Apple', quantity: 3 },
      { veggieName: 'Onions', quantity: 2 },
      { veggieName: 'Peppers', quantity: 1 }
    ],
    baseProcessingTime: 110,
    baseSalePrice: 590, // Raw: 300+20+7 = $327
    experienceRequired: 30000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'complex'
  },
  {
    id: 'fruit_peach_salsa',
    name: 'Peach Salsa',
    description: 'Peaches and tomatoes with onion and a kick of pepper.',
    ingredients: [
      { veggieName: 'Peach', quantity: 2 },
      { veggieName: 'Tomatoes', quantity: 2 },
      { veggieName: 'Onions', quantity: 1 },
      { veggieName: 'Peppers', quantity: 1 }
    ],
    baseProcessingTime: 120,
    baseSalePrice: 860, // Raw: 450+12+10+7 = $479
    experienceRequired: 35000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'complex'
  },
  {
    id: 'fruit_watermelon_relish',
    name: 'Watermelon Cucumber Relish',
    description: 'Cool melon and cucumber with a bite of onion.',
    ingredients: [
      { veggieName: 'Watermelon', quantity: 2 },
      { veggieName: 'Cucumbers', quantity: 3 },
      { veggieName: 'Onions', quantity: 1 }
    ],
    baseProcessingTime: 140,
    baseSalePrice: 3100, // Raw: 1700+15+10 = $1,725
    experienceRequired: 50000,
    requiredGuildUpgrade: 'growers_fruit_cultivation',
    category: 'complex'
  }
];

// Recipe categories and their general characteristics
export const RECIPE_CATEGORIES = {
  simple: {
    name: 'Simple',
    description: 'Basic single-vegetable recipes perfect for learning canning',
    color: '#4CAF50',
    processingTimeMultiplier: 1.0,
    profitMultiplier: 1.0
  },
  complex: {
    name: 'Complex',
    description: 'Multi-vegetable recipes with better profits',
    color: '#FF9800',
    processingTimeMultiplier: 1.5,
    profitMultiplier: 1.5
  },
  gourmet: {
    name: 'Gourmet',
    description: 'Premium recipes requiring multiple vegetables and expertise',
    color: '#9C27B0',
    processingTimeMultiplier: 2.0,
    profitMultiplier: 2.0
  }
} as const;

// Helper function to calculate profit margin for a recipe
export function calculateRecipeProfit(recipe: RecipeConfig, veggieData: Array<{name: string, salePrice: number}>): {
  rawValue: number;
  cannedValue: number;
  profitMargin: number;
  profitable: boolean;
} {
  const rawValue = recipe.ingredients.reduce((total, ingredient) => {
    const veggie = veggieData.find(v => v.name === ingredient.veggieName);
    return total + (veggie?.salePrice || 0) * ingredient.quantity;
  }, 0);
  
  const cannedValue = recipe.baseSalePrice;
  const profitMargin = rawValue > 0 ? ((cannedValue - rawValue) / rawValue) * 100 : 0;
  
  return {
    rawValue,
    cannedValue,
    profitMargin,
    profitable: cannedValue > rawValue
  };
}