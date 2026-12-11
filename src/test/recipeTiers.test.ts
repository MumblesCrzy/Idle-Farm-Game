/**
 * Tests for jar prices from the farm's Better Seeds and the recipe tiers: every vegetable recipe
 * gets the average Better Seeds level of the unlocked vegetables, and Complex and Gourmet
 * recipes earn 3x and 5x the cook's work. The live pay, the Kitchen's prices and the filter agree.
 */
import { describe, it, expect } from 'vitest';
import {
  getBatchRewards,
  getCanningSeedsMultiplier,
  getRecipeTier,
  getRecipeTierMultiplier,
  type CanningCrop
} from '../utils/canningSimulation';
import { filterRecipesByCategory, getEffectiveSalePrice } from '../utils/recipeHelpers';
import { INITIAL_RECIPES } from '../data/recipes';
import type { Recipe } from '../types/canning';

const VEGETABLES = ['Radish', 'Lettuce', 'Green Beans', 'Zucchini', 'Cucumbers', 'Tomatoes', 'Peppers', 'Carrots', 'Broccoli', 'Onions'];

/** A recipe taking one of each of the first `count` vegetables */
const recipeWith = (count: number, price = 10): Recipe => ({
  id: 'r' + count,
  name: 'Recipe ' + count,
  description: '',
  ingredients: VEGETABLES.slice(0, count).map((veggieName, veggieIndex) => ({ veggieIndex, veggieName, quantity: 1 })),
  processingTime: 30,
  baseProcessingTime: 30,
  salePrice: price,
  baseSalePrice: price,
  experienceRequired: 0,
  unlocked: true,
  timesCompleted: 0
});

/** A recipe from the game's recipe list */
const gameRecipe = (id: string): Recipe => {
  const config = INITIAL_RECIPES.find(r => r.id === id);
  if (!config) throw new Error('No recipe ' + id);
  return {
    id: config.id,
    name: config.name,
    description: config.description,
    ingredients: config.ingredients.map(ing => ({
      veggieIndex: VEGETABLES.indexOf(ing.veggieName),
      veggieName: ing.veggieName,
      quantity: ing.quantity
    })),
    honeyRequirement: config.honeyRequirement,
    processingTime: config.baseProcessingTime,
    baseProcessingTime: config.baseProcessingTime,
    salePrice: config.baseSalePrice,
    baseSalePrice: config.baseSalePrice,
    experienceRequired: config.experienceRequired,
    unlocked: true,
    timesCompleted: 0
  };
};

/** All ten vegetables unlocked, at these Better Seeds levels */
const farm = (levels: number[]): Array<CanningCrop & { salePrice: number }> => VEGETABLES.map((name, i) => ({
  name,
  stash: 100,
  salePrice: 1,
  betterSeedsLevel: levels[i] ?? 0,
  unlocked: true,
  cropType: 'vegetable'
}));

describe('recipe tiers', () => {
  it('sorts recipes by crop count: Simple up to 2, Complex 3 or 4, Gourmet 5 or more', () => {
    expect([0, 1, 2, 3, 4, 5, 10].map(count => getRecipeTier(recipeWith(count))))
      .toEqual(['simple', 'simple', 'simple', 'complex', 'complex', 'gourmet', 'gourmet']);
  });

  it('multiplies Simple jars by 1, Complex by 3 and Gourmet by 5', () => {
    expect([2, 3, 5].map(count => getRecipeTierMultiplier(recipeWith(count)))).toEqual([1, 3, 5]);
  });

  it('counts only crops: a honey recipe with one crop is Simple', () => {
    expect(getRecipeTier(gameRecipe('honey_radish_medley'))).toBe('simple');
    expect(getRecipeTier(gameRecipe('beekeepers_pride'))).toBe('gourmet');
  });

  it('drives the Kitchen filter', () => {
    const recipes = [1, 2, 3, 4, 5, 6].map(count => recipeWith(count));
    const counts = (filter: 'simple' | 'complex' | 'gourmet') =>
      filterRecipesByCategory(recipes, filter, () => true).map(r => r.ingredients.length);
    expect(counts('simple')).toEqual([1, 2]);
    expect(counts('complex')).toEqual([3, 4]);
    expect(counts('gourmet')).toEqual([5, 6]);
  });
});

describe("the farm's Better Seeds on jars", () => {
  it('uses the average level of the unlocked vegetables, whatever the recipe takes', () => {
    const crops = farm([6, 0, 3]);
    // (6 + 0 + 3) / 10 = 0.9
    expect(getCanningSeedsMultiplier(recipeWith(1), crops, false)).toBeCloseTo(1.25 ** 0.9);
    expect(getCanningSeedsMultiplier(recipeWith(5), crops, false)).toBeCloseTo(1.25 ** 0.9);
    expect(getCanningSeedsMultiplier(recipeWith(1), crops, true)).toBeCloseTo(1.5 ** 0.9);
  });

  it('leaves locked vegetables and fruits out of the average', () => {
    const crops: CanningCrop[] = [
      { name: 'Radish', stash: 0, betterSeedsLevel: 4, unlocked: true, cropType: 'vegetable' },
      { name: 'Lettuce', stash: 0, betterSeedsLevel: 2, unlocked: true, cropType: 'vegetable' },
      { name: 'Onions', stash: 0, betterSeedsLevel: 0, unlocked: false, cropType: 'vegetable' },
      { name: 'Strawberry', stash: 0, betterSeedsLevel: 9, unlocked: true, cropType: 'fruit' }
    ];
    expect(getCanningSeedsMultiplier(recipeWith(1), crops, false)).toBeCloseTo(1.25 ** 3);
  });

  it('gives no bonus to recipes without crops', () => {
    expect(getCanningSeedsMultiplier(recipeWith(0), farm([8, 8, 8]), true)).toBe(1);
  });
});

describe('jar pay', () => {
  it('pays price x Better Seeds x tier, and the Kitchen shows the same price', () => {
    const crops = farm([2, 2, 2, 2, 2, 2, 2, 2, 2, 2]);
    const gourmet = recipeWith(5);
    const money = getBatchRewards(gourmet, false, [], crops, false, undefined, () => 0.99).money;
    // Five crops at $1 back, plus the cook's work
    expect(money).toBeCloseTo(5 + 10 * 1.25 ** 2 * 5);
    expect(getEffectiveSalePrice(gourmet, { veggies: crops, heirloomOwned: false })).toBeCloseTo(money);
  });

  it('no longer lets cheap Radish levels put Honey Radish Medley ahead of Beekeeper\'s Pride', () => {
    // Radish Better Seeds cost the least, so the Radish runs well ahead of the other crops
    const crops = farm([22, 20, 19, 18, 17, 16, 16, 15, 14, 13]);
    const perSecond = (id: string) => {
      const recipe = gameRecipe(id);
      return getEffectiveSalePrice(recipe, { veggies: crops, heirloomOwned: true }) / recipe.baseProcessingTime;
    };
    expect(perSecond('beekeepers_pride')).toBeGreaterThan(perSecond('honey_radish_medley') * 10);
  });
});
