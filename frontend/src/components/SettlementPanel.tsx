// FILE: Desktop/ShadowGrid/frontend/src/components/SettlementPanel.tsx

type SettlementPanelProps = {
  positionOpen: boolean;
  onSettle: (pnl: number) => void;
  isSettled: boolean;
  pnl: number | null;
};

export default function SettlementPanel({
  positionOpen,
  onSettle,
  isSettled,
  pnl,
}: SettlementPanelProps) {
  return (
    <div className="panel">
      <p className="panel-title">SETTLEMENT</p>
      {!positionOpen ? (
        <div className="position-status">Open a position to settle</div>
      ) : !isSettled ? (
        <button
          className="btn-primary"
          type="button"
          onClick={() => onSettle(Math.floor(Math.random() * 2001) - 500)}
        >
          CLOSE POSITION
        </button>
      ) : (
        <div className="pnl-reveal">
          <p>Arcium MPC revealed final result:</p>
          <div className={'pnl-value ' + ((pnl ?? 0) >= 0 ? 'positive' : 'negative')}>
            {(pnl ?? 0) >= 0 ? '+' : ''}
            {pnl ?? 0} USDC
          </div>
          <p className="encrypted-hint">Only PnL revealed. Trade history remains encrypted.</p>
        </div>
      )}
    </div>
  );
}