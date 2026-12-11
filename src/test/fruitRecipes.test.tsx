/**
 * Tests for the fruit recipes that the Growers' Fruit Cultivation opens, Better Seeds on jars for
 * each crop family, and batches that pay their crops' raw value plus the cook's work.
 */
import { describe, it, expect, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { GameClockProvider } from '../hooks/useGameClock';
import { useCanningSystem } from '../hooks/useCanningSystem';
import { DEFAULT_GUILD_STATE, type GuildState } from '../types/guilds';
import type { Recipe } from '../types/canning';
import { getBatchRewards, getCanningSeedsMultiplier, getRecipeTier, type CanningCrop } from '../utils/canningSimulation';
import {
  CELLAR_RECIPES_UPGRADE,
  FRUIT_RECIPES_UPGRADE,
  filterRecipesByCategory,
  getEffectiveSalePrice,
  getRawIngredientValue,
  getRecipeProfit
} from '../utils/recipeHelpers';
import { INITIAL_RECIPES } from '../data/recipes';
import { VEGGIE_CONFIGS } from '../data/veggieConfigs';
import { FRUIT_CONFIGS } from '../data/fruitConfigs';

/** A guild state with these upgrade levels bought */
const withUpgrades = (base: GuildState, levels: Record<string, number>): GuildState => ({
  ...base,
  purchasedUpgrades: [...base.purchasedUpgrades, ...Object.keys(levels)],
  upgradeLevels: { ...base.upgradeLevels, ...levels }
});
const grower: GuildState = { ...DEFAULT_GUILD_STATE, committedGuild: 'growers', status: 'committed', commitmentDay: 1 };
const preserver: GuildState = { ...DEFAULT_GUILD_STATE, committedGuild: 'preservers', status: 'committed', commitmentDay: 1 };

const fruitConfigs = INITIAL_RECIPES.filter(config => config.requiredGuildUpgrade === FRUIT_RECIPES_UPGRADE);
const fruitNames = new Set(FRUIT_CONFIGS.map(fruit => fruit.name));
const basePrices = new Map([...VEGGIE_CONFIGS, ...FRUIT_CONFIGS].map(config => [config.name, config.salePrice]));

/** A recipe from the game's list */
const gameRecipe = (id: string): Recipe => {
  const config = INITIAL_RECIPES.find(r => r.id === id);
  if (!config) throw new Error('No recipe ' + id);
  return {
    id: config.id,
    name: config.name,
    description: config.description,
    ingredients: config.ingredients.map((ingredient, veggieIndex) => ({ veggieIndex, ...ingredient })),
    honeyRequirement: config.honeyRequirement,
    processingTime: config.baseProcessingTime,
    baseProcessingTime: config.baseProcessingTime,
    salePrice: config.baseSalePrice,
    baseSalePrice: config.baseSalePrice,
    experienceRequired: config.experienceRequired,
    requiredGuildUpgrade: config.requiredGuildUpgrade,
    unlocked: true,
    timesCompleted: 0
  };
};

type PricedCrop = CanningCrop & { salePrice: number };

/**
 * Every vegetable unlocked at one Better Seeds level, then the first fruits unlocked at the
 * levels given and the rest locked. Prices follow the levels, without Heirloom Seeds.
 */
const farm = (vegetableLevel: number, fruitLevels: number[]): PricedCrop[] => [
  ...VEGGIE_CONFIGS.map(config => ({
    name: config.name,
    stash: 100,
    salePrice: config.salePrice * 1.25 ** vegetableLevel,
    betterSeedsLevel: vegetableLevel,
    unlocked: true,
    cropType: 'vegetable' as const
  })),
  ...FRUIT_CONFIGS.map((config, i) => ({
    name: config.name,
    stash: 100,
    salePrice: config.salePrice * 1.25 ** (fruitLevels[i] ?? 0),
    betterSeedsLevel: fruitLevels[i] ?? 0,
    unlocked: i < fruitLevels.length,
    cropType: 'fruit' as const
  }))
];

/** Random rolls in order; repeats the last one */
const rolls = (...values: number[]) => {
  let i = 0;
  return () => values[Math.min(i++, values.length - 1)];
};

describe('fruit recipes', () => {
  it('are 19, each with fruit, sorted into tiers by crop count, and worth more than their crops sold raw', () => {
    expect(fruitConfigs).toHaveLength(19);
    for (const config of fruitConfigs) {
      expect(config.ingredients.some(ingredient => fruitNames.has(ingredient.veggieName))).toBe(true);
      const raw = config.ingredients.reduce((sum, ingredient) => {
        expect(basePrices.has(ingredient.veggieName)).toBe(true);
        return sum + (basePrices.get(ingredient.veggieName) ?? 0) * ingredient.quantity;
      }, 0);
      expect(config.baseSalePrice).toBeGreaterThan(raw * 1.5);
      expect(config.category).toBe(getRecipeTier(gameRecipe(config.id)));
    }
  });

  it('give every fruit a jar of its own', () => {
    for (const fruit of fruitNames) {
      expect(fruitConfigs.some(config => config.ingredients.length === 1 && config.ingredients[0].veggieName === fruit)).toBe(true);
    }
  });

  it('appear once Fruit Cultivation is bought, then unlock with canning experience', () => {
    const wrapper = ({ children }: { children: ReactNode }) => <GameClockProvider>{children}</GameClockProvider>;
    const veggies = [{ name: 'Radish', stash: 10, salePrice: 1 }];
    const { result, rerender } = renderHook(({ guildState }) => useCanningSystem(
      veggies, vi.fn(), false, 0, vi.fn(), 0, vi.fn(), undefined, 'profit', 3,
      undefined, undefined, undefined, undefined, undefined, undefined, guildState
    ), { initialProps: { guildState: grower }, wrapper });
    const fruit = () => result.current.canningState.recipes.filter(r => r.requiredGuildUpgrade === FRUIT_RECIPES_UPGRADE);

    expect(fruit()).toHaveLength(0);
    rerender({ guildState: withUpgrades(grower, { [FRUIT_RECIPES_UPGRADE]: 1 }) });
    expect(fruit()).toHaveLength(19);
    expect(fruit().every(r => !r.unlocked)).toBe(true);
  });

  it('stay open in any guild when a Legacy keeps Fruit Cultivation', () => {
    const wrapper = ({ children }: { children: ReactNode }) => <GameClockProvider>{children}</GameClockProvider>;
    const veggies = [{ name: 'Radish', stash: 10, salePrice: 1 }];
    const kept: GuildState = { ...DEFAULT_GUILD_STATE, legacy: { count: 1, keptLevels: {}, keptUnlocks: [FRUIT_RECIPES_UPGRADE], history: [] } };
    const { result } = renderHook(() => useCanningSystem(
      veggies, vi.fn(), false, 0, vi.fn(), 0, vi.fn(), undefined, 'profit', 3,
      undefined, undefined, undefined, undefined, undefined, undefined, kept
    ), { wrapper });

    expect(result.current.canningState.recipes.filter(r => r.requiredGuildUpgrade === FRUIT_RECIPES_UPGRADE)).toHaveLength(19);
  });

  it('have their own filter, which the Cellar filter leaves alone', () => {
    const recipes = INITIAL_RECIPES.map(config => gameRecipe(config.id));

    expect(filterRecipesByCategory(recipes, 'fruit', () => true).map(r => r.id)).toEqual(fruitConfigs.map(config => config.id));
    expect(filterRecipesByCategory(recipes, 'cellar', () => true).every(r => r.requiredGuildUpgrade === CELLAR_RECIPES_UPGRADE)).toBe(true);
  });
});

describe('Better Seeds on jars, by crop family', () => {
  it('use the vegetables\' average for a vegetable recipe, whatever the fruits', () => {
    const radish = gameRecipe('canned_radish');

    expect(getCanningSeedsMultiplier(radish, farm(4, [0, 0, 0]), false)).toBe(1.25 ** 4);
    expect(getCanningSeedsMultiplier(radish, farm(4, [10, 10, 10]), false)).toBe(1.25 ** 4);
  });

  it('use the unlocked fruits\' average for a fruit recipe', () => {
    // Strawberry at 4 and Blueberry at 2 are unlocked: an average of 3
    expect(getCanningSeedsMultiplier(gameRecipe('fruit_strawberry_jam'), farm(10, [4, 2]), false)).toBe(1.25 ** 3);
  });

  it('give a fruit recipe nothing before any fruit is unlocked', () => {
    expect(getCanningSeedsMultiplier(gameRecipe('fruit_strawberry_jam'), farm(10, []), false)).toBe(1);
  });

  it('count each crop at its own family\'s average in a recipe with both, weighed by its base price', () => {
    // Apple Chutney: 3 Apples at $100 with the fruits at 2, then 2 Onions at $10 and 1 Pepper at $7 with the vegetables at 8
    const expected = (300 * 1.25 ** 2 + 27 * 1.25 ** 8) / 327;

    expect(getCanningSeedsMultiplier(gameRecipe('fruit_apple_chutney'), farm(8, [2, 2, 2, 2, 2]), false)).toBeCloseTo(expected, 10);
  });
});

describe('a batch', () => {
  it('pays its crops\' raw value plus the cook\'s work, which is the profit', () => {
    const crops = farm(2, []);
    const radish = gameRecipe('canned_radish');
    const raw = 3 * 1.25 ** 2;
    const work = 5 * 1.25 ** 2;

    expect(getBatchRewards(radish, false, [], crops, false, undefined, () => 0.99).money).toBeCloseTo(raw + work);
    expect(getRawIngredientValue(radish, { veggies: crops, heirloomOwned: false })).toBeCloseTo(raw);
    expect(getEffectiveSalePrice(radish, { veggies: crops, heirloomOwned: false })).toBeCloseTo(raw + work);
    expect(getRecipeProfit(radish, { veggies: crops, heirloomOwned: false })).toBeCloseTo(work);
  });

  it('never pays less than its crops, however far ahead their Better Seeds run', () => {
    // The Strawberries 12 levels ahead of the newest fruits, as cheap Better Seeds leave them
    const crops = farm(10, [12, 0, 0, 0]);
    const jam = gameRecipe('fruit_strawberry_jam');
    const raw = getRawIngredientValue(jam, { veggies: crops, heirloomOwned: false });

    expect(getBatchRewards(jam, false, [], crops, false, undefined, () => 0.99).money).toBeGreaterThan(raw);
    expect(getRecipeProfit(jam, { veggies: crops, heirloomOwned: false })).toBeGreaterThan(0);
  });

  it('multiplies only the cook\'s work for extra jars, guild value and Prize Jars', () => {
    const crops = [{ name: 'Radish', stash: 0, salePrice: 4 }];
    const sealed = withUpgrades(preserver, { preservers_pressure_canner: 2, preservers_seal_of_quality: 5 });
    const radish = gameRecipe('canned_radish');

    // 3 Radishes at $4 back, then $5 with the Preservers' 1.2, three jars and a Prize Jar
    const rewards = getBatchRewards(radish, false, [], crops, false, sealed, rolls(0.99, 0.1));
    expect(rewards.prize).toBe(true);
    expect(rewards.money).toBeCloseTo(12 + 5 * 1.2 * 3 * 2);
  });
});
