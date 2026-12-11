/**
 * Tests for the Growers' two newer upgrades, Wildflower Borders and Harvest Offerings, and
 * Natural Purity, the members' raw crop bonus.
 */
import { describe, it, expect } from 'vitest';
import { DEFAULT_GUILD_STATE, type GuildState } from '../types/guilds';
import { GROWERS_UPGRADES, GUILDS, GUILDS_UNLOCK_TIER } from '../data/guildData';
import {
  applyGuildPriceBonuses,
  awardHarvestCurrency,
  getGuildUpgradeCost,
  getRawCropPriceMultiplier,
  getSigilsPerHarvest,
  getWildflowerYieldBonus
} from '../utils/guildCalculations';
import { calculateHarvestAmount } from '../utils/harvestCalculations';

/** A guild state with these upgrade levels bought */
const withUpgrades = (base: GuildState, levels: Record<string, number>): GuildState => ({
  ...base,
  purchasedUpgrades: [...base.purchasedUpgrades, ...Object.keys(levels)],
  upgradeLevels: { ...base.upgradeLevels, ...levels }
});
/** A guild state with these levels kept from an earlier Legacy */
const keeping = (base: GuildState, keptLevels: Record<string, number>): GuildState => ({
  ...base,
  legacy: { count: 1, keptLevels, keptUnlocks: [], history: [] }
});
const grower: GuildState = { ...DEFAULT_GUILD_STATE, committedGuild: 'growers', status: 'committed', commitmentDay: 1 };
const preserver: GuildState = { ...DEFAULT_GUILD_STATE, committedGuild: 'preservers', status: 'committed', commitmentDay: 1 };

const upgrade = (id: string) => {
  const found = GROWERS_UPGRADES.find(u => u.id === id);
  if (!found) throw new Error('No upgrade ' + id);
  return found;
};

describe('the Growers Guild', () => {
  it('has as many upgrades as every other guild', () => {
    for (const guild of GUILDS) {
      expect(guild.upgrades, guild.id).toHaveLength(12);
    }
  });

  it('sells the two new upgrades for Sigils once you join', () => {
    for (const id of ['growers_wildflower_borders', 'growers_harvest_offerings']) {
      expect(upgrade(id).currencyType).toBe('sigils');
      expect(upgrade(id).tier).toBe(2);
    }
    const offerings = upgrade('growers_harvest_offerings');
    expect([0, 1, 2, 3].map(level => getGuildUpgradeCost(offerings, level))).toEqual([250, 625, 1563, 3906]);
  });
});

describe('Harvest Offerings', () => {
  it('adds a Sigil per level to every manual harvest, up to 5', () => {
    expect(getSigilsPerHarvest(grower)).toBe(1);
    const offered = withUpgrades(grower, { growers_harvest_offerings: 4 });

    expect(getSigilsPerHarvest(offered)).toBe(5);
    expect(awardHarvestCurrency(offered, 3, GUILDS_UNLOCK_TIER).guildCurrencies.growers).toBe(15);
  });

  it('leaves Guild Tokens alone before a guild is chosen', () => {
    const kept = keeping(DEFAULT_GUILD_STATE, { growers_harvest_offerings: 2 });
    const after = awardHarvestCurrency(kept, 1, GUILDS_UNLOCK_TIER);

    expect(after.guildTokens).toBe(DEFAULT_GUILD_STATE.guildTokens + 1);
    expect(after.guildCurrencies.growers).toBe(DEFAULT_GUILD_STATE.guildCurrencies.growers);
  });
});

describe('Wildflower Borders', () => {
  it('adds 5% crops per level to every harvest, rounded up once with Pollen Harmony', () => {
    const full = withUpgrades(grower, { growers_wildflower_borders: 10 });
    expect(getWildflowerYieldBonus(full)).toBeCloseTo(0.5);

    // By hand: 1, 9 more plots and the Growers' 1 make 11, times 1.05 for Pollen Harmony alone or 1.55 with the borders
    expect(calculateHarvestAmount(9, 'Spring', [], 0, false, grower).amount).toBe(12);
    expect(calculateHarvestAmount(9, 'Spring', [], 0, false, full).amount).toBe(18);
    // By machine: 10, times 1.55
    expect(calculateHarvestAmount(9, 'Spring', [], 0, true, full).amount).toBe(16);
  });

  it('keeps working in any guild when a Legacy keeps its levels', () => {
    // 1 and 9 more plots make 10, times 1.25 for 5 kept levels
    expect(calculateHarvestAmount(9, 'Spring', [], 0, false, keeping(preserver, { growers_wildflower_borders: 5 })).amount).toBe(13);
  });
});

describe('Natural Purity', () => {
  it('sells committed Growers\' raw crops for 25% more, on top of the upgrades', () => {
    expect(getRawCropPriceMultiplier(grower)).toBe(1.25);
    expect(applyGuildPriceBonuses(10, grower)).toBeCloseTo(12.5);
    expect(applyGuildPriceBonuses(10, withUpgrades(grower, { growers_selective_breeding: 10 }))).toBeCloseTo(16.25);
  });

  it('is for members only, and the Preservers still sell raw crops for less', () => {
    expect(applyGuildPriceBonuses(10, DEFAULT_GUILD_STATE)).toBe(10);
    expect(applyGuildPriceBonuses(10, preserver)).toBeCloseTo(9);
  });
});
