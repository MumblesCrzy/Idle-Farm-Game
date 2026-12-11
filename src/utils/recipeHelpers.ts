import type { Recipe } from '../types/canning';
import type { CropType, RecipeFilter, RecipeSort } from '../types/game';
import type { GuildState } from '../types/guilds';
import { getJarsPerBatch, getRecipeValueMultiplier } from './guildCalculations';
import { getCanningSeedsMultiplier, getCropValue, getRecipeTier, getRecipeTierMultiplier } from './canningSimulation';
import { getVeggieImage, ICON_GOLDEN_HONEY, ICON_HONEY } from '../config/assetPaths';

/** A recipe's ingredients as pictures: each crop, then honey and Golden Honey when it needs them */
export const recipeIcons = (recipe: Pick<Recipe, 'ingredients' | 'honeyRequirement'>): string[] => [
  ...recipe.ingredients.map(ingredient => getVeggieImage(ingredient.veggieName)),
  ...(recipe.honeyRequirement?.regular ? [ICON_HONEY] : []),
  ...(recipe.honeyRequirement?.golden ? [ICON_GOLDEN_HONEY] : [])
];

export type VeggieContext = {
  name: string;
  salePrice: number;
  betterSeedsLevel?: number;
  /** Locked crops and fruits leave the farm's Better Seeds average */
  unlocked?: boolean;
  cropType?: CropType;
};

export type RecipeValueContext = {
  veggies: VeggieContext[];
  heirloomOwned: boolean;
  efficiencyMultiplier?: number;
  /** Guild rules on canning value and jars; leave out for none */
  guildState?: GuildState;
};

/** The Preservers upgrade that opens the Cellar recipes */
export const CELLAR_RECIPES_UPGRADE = 'preservers_cellar_recipes';

/** The Growers upgrade that opens the fruits, and with them the fruit recipes */
export const FRUIT_RECIPES_UPGRADE = 'growers_fruit_cultivation';

export const filterRecipesByCategory = (
  recipes: Recipe[],
  recipeFilter: RecipeFilter,
  canMakeRecipe: (recipe: Recipe) => boolean,
  canMakeOnly: boolean = false
): Recipe[] => {
  let filtered = recipes.filter(recipe => recipe.unlocked);

  // Apply "Can Make" filter first if enabled
  if (canMakeOnly) {
    filtered = filtered.filter(recipe => canMakeRecipe(recipe));
  }

  // Then apply category filter
  switch (recipeFilter) {
    case 'simple':
    case 'complex':
    case 'gourmet':
      filtered = filtered.filter(recipe => getRecipeTier(recipe) === recipeFilter);
      break;
    case 'honey':
      filtered = filtered.filter(recipe => !!recipe.honeyRequirement);
      break;
    case 'cellar':
      filtered = filtered.filter(recipe => recipe.requiredGuildUpgrade === CELLAR_RECIPES_UPGRADE);
      break;
    case 'fruit':
      filtered = filtered.filter(recipe => recipe.requiredGuildUpgrade === FRUIT_RECIPES_UPGRADE);
      break;
    default:
      break;
  }

  return filtered;
};

/**
 * The cook's work in one batch, which is its profit over selling the crops: price, Family Recipe,
 * the farm's Better Seeds for the recipe's crops, the recipe's tier, the guild's value rules and
 * the jars per batch. Heirloom Touch's chance of a bonus jar and Prize Jars are left out.
 */
export const getCookWork = (
  recipe: Recipe,
  context: RecipeValueContext
): number => {
  const efficiencyMultiplier = context.efficiencyMultiplier ?? 1;
  const jars = getJarsPerBatch(context.guildState);
  return recipe.salePrice * efficiencyMultiplier * getCanningSeedsMultiplier(recipe, context.veggies, context.heirloomOwned)
    * getRecipeTierMultiplier(recipe) * getRecipeValueMultiplier(context.guildState, recipe) * jars;
};

/** What the recipe's crops would sell for raw */
export const getRawIngredientValue = (
  recipe: Recipe,
  context: RecipeValueContext
): number => getCropValue(recipe, context.veggies);

/** What one batch sells for: its crops' raw value plus the cook's work */
export const getEffectiveSalePrice = (
  recipe: Recipe,
  context: RecipeValueContext
): number => getRawIngredientValue(recipe, context) + getCookWork(recipe, context);

/** A batch's profit over selling its crops raw: the cook's work */
export const getRecipeProfit = (
  recipe: Recipe,
  context: RecipeValueContext
): number => getCookWork(recipe, context);

export const sortRecipesByPreference = (
  recipes: Recipe[],
  recipeSort: RecipeSort,
  context: RecipeValueContext
): Recipe[] => {
  return [...recipes].sort((a, b) => {
    switch (recipeSort) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'profit': {
        const profitA = getRecipeProfit(a, context);
        const profitB = getRecipeProfit(b, context);
        return profitB - profitA;
      }
      case 'time':
        return a.processingTime - b.processingTime;
      case 'difficulty':
        return b.ingredients.length - a.ingredients.length;
      default:
        return 0;
    }
  });
};
