/**
 * Tests for the warning before a larger farm that adds no plots. Under 100 Growing Experience
 * the next farm keeps the same max plots, so Buy Larger Farm asks first, and Acknowledge and
 * Buy goes ahead anyway.
 */
import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import StatsDisplay from '../components/StatsDisplay';
import { DEFAULT_GUILD_STATE } from '../types/guilds';
import { formatNumber } from '../utils/gameCalculations';

/** The header with every plot in use */
const header = ({ experience, money = 1_000, takeover }: { experience: number; money?: number; takeover?: () => void }) => {
  const buyLargerFarm = vi.fn();
  render(
    <StatsDisplay
      day={10}
      totalDaysElapsed={9}
      season="Spring"
      currentWeather="Clear"
      totalPlotsUsed={10}
      maxPlots={10}
      money={money}
      knowledge={0}
      veggies={[]}
      setShowAdvancedStash={vi.fn()}
      formatNumber={formatNumber}
      experience={experience}
      farmCost={100}
      farmTier={2}
      handleBuyLargerFarm={buyLargerFarm}
      handleHostileTakeover={takeover}
      guildState={DEFAULT_GUILD_STATE}
    />
  );
  return buyLargerFarm;
};

const buyButton = () => screen.getByRole('button', { name: 'Buy Larger Farm' });

describe('the No new plots warning', () => {
  it('asks first when the larger farm would keep the same max plots', () => {
    const buyLargerFarm = header({ experience: 60 });
    fireEvent.click(buyButton());

    const warning = screen.getByRole('alertdialog', { name: 'No new plots' });
    expect(warning).toHaveTextContent('would still have 10 max plots');
    expect(warning).toHaveTextContent('you have 60');
    expect(warning).toHaveTextContent('moves you up to Farm Tier 3');
    expect(warning).toHaveTextContent('40 more Growing Experience adds a plot');
    expect(buyLargerFarm).not.toHaveBeenCalled();
  });

  it('buys anyway once the player acknowledges it', () => {
    const buyLargerFarm = header({ experience: 60 });
    fireEvent.click(buyButton());
    fireEvent.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'Acknowledge and Buy' }));

    expect(buyLargerFarm).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  });

  it('buys nothing on Cancel or Escape', () => {
    const buyLargerFarm = header({ experience: 0 });
    fireEvent.click(buyButton());
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();

    fireEvent.click(buyButton());
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(buyLargerFarm).not.toHaveBeenCalled();
  });

  it('buys at once when the larger farm adds plots', () => {
    const buyLargerFarm = header({ experience: 100 });
    fireEvent.click(buyButton());

    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(buyLargerFarm).toHaveBeenCalledTimes(1);
  });

  it('also guards the plain farm beside a Hostile Takeover', () => {
    const takeover = vi.fn();
    const buyLargerFarm = header({ experience: 60, takeover });
    fireEvent.click(buyButton());

    expect(screen.getByRole('alertdialog', { name: 'No new plots' })).toBeInTheDocument();
    expect(buyLargerFarm).not.toHaveBeenCalled();
    expect(takeover).not.toHaveBeenCalled();
  });
});
