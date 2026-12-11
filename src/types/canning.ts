// Types for the Canning system in Farm Idle Game v1.5.0

export type CanningIngredient = {
  veggieIndex: number; // Index in the veggies array
  veggieName: string; // Name for display purposes
  quantity: number; // How many of this veggie needed
};

export type HoneyRequirement = {
  regular: number; // Regular honey required
  golden: number; // Golden honey required
};

export type Recipe = {
  id: string; // Unique identifier for the recipe
  name: string; // Display name of the canned product
  description: string; // Description of what this recipe makes
  ingredients: CanningIngredient[]; // What veggies are needed
  honeyRequirement?: HoneyRequirement; // Optional honey requirements (for honey recipes)
  tier?: 'tier1' | 'tier2' | 'tier3' | 'tier4' | 'tier5'; // Honey recipe tier
  honeyCollectedRequired?: number; // Total honey collected milestone to unlock
  processingTime: number; // Time in seconds to complete canning
  baseProcessingTime: number; // Original processing time (for upgrade calculations)
  salePrice: number; // How much the canned product sells for
  baseSalePrice: number; // Original sale price (for upgrade calculations)
  experienceRequired: number; // Experience needed to unlock this recipe
  requiredAchievementId?: string; // Achievement ID that must be unlocked to unlock this recipe
  requiredGuildUpgrade?: string; // Guild upgrade that must be owned for the recipe to appear (Cellar and fruit recipes)
  requiredBeeUpgrade?: string; // Bee upgrade that must be owned for the recipe to appear (the honey jars)
  unlocked: boolean; // Whether player has unlocked this recipe
  timesCompleted: number; // Track how many times player has made this recipe
};

export type CanningProcess = {
  recipeId: string; // Which recipe is being processed
  startTime: number; // When this process started (for save/load)
  remainingTime: number; // How much time is left in seconds
  totalTime: number; // Total processing time (including speed bonuses)
  completed: boolean; // Whether this process is finished
  automated?: boolean; // Whether this process was started automatically
  machine?: number; // The factory floor machine running this batch (Engineers)
};

// One machine on the Engineers' factory floor, one per stove slot
export type CanningMachine = {
  recipeId: string | null; // The recipe it makes again and again, or null when none is set
  jarsMade: number; // Jars it has made since its recipe was set
};

export type CanningUpgrade = {
  id: string; // Unique identifier
  name: string; // Display name
  description: string; // What this upgrade does
  type: 'speed' | 'efficiency' | 'quality' | 'automation'; // Category of upgrade
  level: number; // Current level
  cost: number; // Current cost to upgrade
  baseCost: number; // Original cost (for scaling calculations)
  upgradeCostScaling: number; // Scaling factor for cost increases
  costCurrency: 'money' | 'knowledge'; // What currency this costs
  maxLevel?: number; // Optional max level
  effect: number; // Current effect value (calculated from level)
  unlocked: boolean; // Whether this upgrade is available
  experienceRequired?: number; // Experience needed to unlock
};

export type CanningState = {
  // Recipe management
  recipes: Recipe[];
  unlockedRecipes: string[]; // Array of recipe IDs that are unlocked
  
  // Active canning processes
  activeProcesses: CanningProcess[];
  maxSimultaneousProcesses: number; // How many can be running at once
  
  // Upgrades
  upgrades: CanningUpgrade[];
  
  // Stats and progression
  totalItemsCanned: number; // Lifetime counter
  canningExperience: number; // Separate experience for canning unlocks
  
  // Auto-canning system
  autoCanning: {
    enabled: boolean;
    selectedRecipes: string[]; // Which recipes to auto-make
    priorityOrder: string[]; // Order to attempt recipes
  };

  // The Engineers' factory floor (missing until a member's floor is first set up)
  machines?: CanningMachine[];
  floorBatches?: number; // Batches off the factory floor, ever
};

// Rush Batch (Preservers Guild): what the Canning tab needs to show and use the button
export type RushBatchControl = {
  cost: number; // Wax Seals one rush costs now
  canRush: boolean; // Whether a rush is possible now: batches running and Seals enough
  onRush: () => void;
};

// Canning-related upgrade types for individual veggies
export type VeggieCanningUpgrade = {
  // Per-veggie upgrades that affect canning
  canningYield: {
    level: number;
    cost: number;
    effect: number; // Multiplier for how many vegetables this veggie produces when harvested
  };
  canningQuality: {
    level: number;
    cost: number;
    effect: number; // Multiplier for sale price when this veggie is used in recipes
  };
};

// Configuration for recipe definitions
export type RecipeConfig = {
  id: string;
  name: string;
  description: string;
  ingredients: Array<{
    veggieName: string;
    quantity: number;
  }>;
  honeyRequirement?: {
    regular: number;
    golden: number;
  };
  tier?: 'tier1' | 'tier2' | 'tier3' | 'tier4' | 'tier5';
  honeyCollectedRequired?: number;
  baseProcessingTime: number; // In seconds
  baseSalePrice: number;
  experienceRequired: number;
  requiredAchievementId?: string; // Achievement ID that must be unlocked to unlock this recipe
  requiredGuildUpgrade?: string; // Guild upgrade that must be owned for the recipe to appear (Cellar recipes)
  requiredBeeUpgrade?: string; // Bee upgrade that must be owned for the recipe to appear (the honey jars)
  category: 'simple' | 'complex' | 'gourmet'; // Difficulty categories
};

// Auto-purchase configuration for canning upgrades
export type CanningAutoPurchase = {
  id: string;
  name: string;
  upgradeId: string; // Which upgrade this auto-purchases
  cycleDays: number; // How often it attempts to purchase
  owned: boolean;
  active: boolean;
  cost: number;
  timer: number;
  costCurrency: 'money' | 'knowledge';
};

// Lean save format - only stores player progress, not game constants
export type LeanCanningProgress = {
  // Upgrade progress (just levels)
  upgradeProgress: Record<string, number>; // upgradeId -> level
  
  // Recipe progress
  unlockedRecipes: string[]; // Recipe IDs that are unlocked
  recipeCompletions: Record<string, number>; // recipeId -> times completed
  
  // Active processes (minimal data needed to restore)
  activeProcesses: Array<{
    recipeId: string;
    startTime: number;
    remainingTime: number;
    totalTime: number;
    automated?: boolean;
  }>;
  
  // Player stats
  totalItemsCanned: number;
  canningExperience: number;
  maxSimultaneousProcesses: number;
  
  // Auto-canning preferences
  autoCanning: {
    enabled: boolean;
    selectedRecipes: string[];
    priorityOrder: string[];
  };
};