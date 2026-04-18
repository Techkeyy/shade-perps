// FILE: Desktop/ShadowGrid/frontend/src/components/MarketTape.tsx

import { useEffect, useState } from 'react';

type MarketTapeProps = {
  price: number;
  direction: 'up' | 'down' | 'flat';
};

export default function MarketTape({ price, direction }: MarketTapeProps) {
  const [history, setHistory] = useState<number[]>([]);

  useEffect(() => {
    setHistory((previous) => [...previous, price].slice(-5));
  }, [price]);

  return (
    <div className="panel">
      <p className="panel-title">MARKET // BTC-PERP</p>
      <div className="market-tape">
        <div className={'price ' + direction}>$ {price.toLocaleString()}</div>
        <p className="encrypted-hint">position data encrypted via Arcium MPC</p>
        <div style={{ marginTop: 12, color: 'var(--text-muted)', fontSize: '0.75rem' }}>
          {history.map((value, index) => (
            <span key={`${value}-${index}`} style={{ marginRight: 8 }}>
              {value.toLocaleString()}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}