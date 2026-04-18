// FILE: Desktop/ShadowGrid/frontend/src/components/RiskBadge.tsx

type RiskState = 'SAFE' | 'WARNING' | 'DANGER';

type RiskBadgeProps = {
  riskState: RiskState;
};

export default function RiskBadge({ riskState }: RiskBadgeProps) {
  return (
    <span className={'risk-badge ' + riskState.toLowerCase()}>
      <span className="dot"></span>
      {riskState}
    </span>
  );
}