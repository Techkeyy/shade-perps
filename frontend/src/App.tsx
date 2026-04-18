// FILE: Desktop/ShadowGrid/frontend/src/App.tsx

import { useEffect, useState } from 'react';
import { DemoFeed } from '../../client/src/market/demoFeed';
import MarketTape from './components/MarketTape';
import PositionTicket from './components/PositionTicket';
import RiskDashboard from './components/RiskDashboard';
import SettlementPanel from './components/SettlementPanel';
import './styles.css';

type PriceDirection = 'up' | 'down' | 'flat';
type RiskState = 'SAFE' | 'WARNING' | 'DANGER';

export default function App() {
  const [currentPrice, setCurrentPrice] = useState(42000);
  const [priceDirection, setPriceDirection] = useState<PriceDirection>('flat');
  const [positionOpen, setPositionOpen] = useState(false);
  const [riskState, setRiskState] = useState<RiskState>('SAFE');
  const [settledPnl, setSettledPnl] = useState<number | null>(null);
  const [isSettled, setIsSettled] = useState(false);

  useEffect(() => {
    const feed = new DemoFeed(42000, 200, 2000);
    let previousPrice = 42000;

    feed.start((price) => {
      if (price > previousPrice) {
        setPriceDirection('up');
      } else if (price < previousPrice) {
        setPriceDirection('down');
      } else {
        setPriceDirection('flat');
      }

      previousPrice = price;
      setCurrentPrice(price);
    });

    return () => {
      feed.stop();
    };
  }, []);

  return (
    <div className="terminal-layout">
      <header className="terminal-header">
        <span className="logo">⬡ SHADE</span>
        <span>
          <span
            className="status-dot"
            style={{
              display: 'inline-block',
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: 'var(--safe)',
              boxShadow: '0 0 6px var(--safe)',
              marginRight: 8,
            }}
          ></span>
          ARCIUM MPC ONLINE
        </span>
      </header>
      <main className="terminal-body">
        <MarketTape price={currentPrice} direction={priceDirection} />
        <PositionTicket onOpen={() => setPositionOpen(true)} disabled={positionOpen} />
        <RiskDashboard
          riskState={riskState}
          positionOpen={positionOpen}
          onRiskChange={setRiskState}
          currentPrice={currentPrice}
        />
        <SettlementPanel
          positionOpen={positionOpen}
          onSettle={(pnl) => {
            setSettledPnl(pnl);
            setIsSettled(true);
          }}
          isSettled={isSettled}
          pnl={settledPnl}
        />
      </main>
    </div>
  );
}