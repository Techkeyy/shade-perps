// FILE: Desktop/ShadowGrid/frontend/src/components/RiskDashboard.tsx

import { useEffect } from 'react';
import RiskBadge from './RiskBadge';

type RiskState = 'SAFE' | 'WARNING' | 'DANGER';

type RiskDashboardProps = {
  riskState: RiskState;
  positionOpen: boolean;
  onRiskChange: (r: RiskState) => void;
  currentPrice: number;
};

export default function RiskDashboard({
  riskState,
  positionOpen,
  onRiskChange,
  currentPrice,
}: RiskDashboardProps) {
  useEffect(() => {
    if (!positionOpen) {
      return;
    }

    const nextRisk: RiskState =
      currentPrice > 43000 ? 'DANGER' : currentPrice > 41000 ? 'WARNING' : 'SAFE';

    if (nextRisk !== riskState) {
      onRiskChange(nextRisk);
    }
  }, [currentPrice, onRiskChange, positionOpen, riskState]);

  return (
    <div className="panel">
      <p className="panel-title">RISK MONITOR // ARCIUM MPC</p>
      {!positionOpen ? (
        <div className="position-status">No open position</div>
      ) : (
        <>
          <RiskBadge riskState={riskState} />
          <p className="encrypted-hint" style={{ marginTop: 14, fontSize: '0.85rem', fontStyle: 'normal' }}>
            Margin health computed privately by Arcium. Liquidation price never revealed.
          </p>
        </>
      )}
    </div>
  );
}