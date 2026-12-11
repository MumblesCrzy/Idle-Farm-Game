/**
 * The warning before a larger farm that adds no plots: under 100 Growing Experience, the next
 * farm keeps the same max plots. The player can cancel, or acknowledge it and buy anyway.
 */
import { useId, type FC } from 'react';
import { createPortal } from 'react-dom';
import InlineIcon from './InlineIcon';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { ICON_WARNING } from '../config/assetPaths';
import styles from './LargerFarmWarning.module.css';

interface LargerFarmWarningProps {
  maxPlots: number;
  experience: number;
  farmCost: number;
  farmTier: number;
  /** Money short of the price turns the buy button off */
  canAfford: boolean;
  onCancel: () => void;
  onBuyAnyway: () => void;
  formatNumber: (num: number, decimalPlaces?: number) => string;
}

const LargerFarmWarning: FC<LargerFarmWarningProps> = ({
  maxPlots,
  experience,
  farmCost,
  farmTier,
  canAfford,
  onCancel,
  onBuyAnyway,
  formatNumber
}) => {
  const { containerRef, handleTabKey } = useFocusTrap(true, onCancel);
  const titleId = useId();
  const bodyId = useId();
  const experienceToNextPlot = Math.max(1, Math.ceil(100 - (experience % 100)));

  return createPortal(
    <div className={styles.overlay} onClick={onCancel}>
      <div
        ref={containerRef}
        className={styles.dialog}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={bodyId}
        onClick={e => e.stopPropagation()}
        onKeyDown={handleTabKey}
      >
        <h2 id={titleId} className={styles.title}>
          <InlineIcon src={ICON_WARNING} size={22} gap={8} />No new plots
        </h2>
        <div id={bodyId} className={styles.body}>
          <p>
            A larger farm now would still have <b>{maxPlots} max plots</b>. You get one more plot
            for every 100 Growing Experience, and you have {formatNumber(Math.floor(experience))}.
          </p>
          <p>
            It still costs ${formatNumber(farmCost, 2)}, moves you up to Farm Tier {farmTier + 1}, and
            starts your crops and upgrades over.
          </p>
          <p className={styles.hint}>
            {formatNumber(experienceToNextPlot)} more Growing Experience adds a plot.
          </p>
        </div>
        <div className={styles.buttons}>
          <button type="button" className={styles.cancel} onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className={styles.confirm} onClick={onBuyAnyway} disabled={!canAfford}>
            Acknowledge and Buy
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default LargerFarmWarning;
