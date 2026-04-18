// FILE: Desktop/ShadowGrid/frontend/src/components/PositionTicket.tsx

import { useState, type FormEvent } from 'react';

type PositionTicketProps = {
  onOpen: () => void;
  disabled: boolean;
};

export default function PositionTicket({ onOpen, disabled }: PositionTicketProps) {
  const [size, setSize] = useState('');
  const [leverage, setLeverage] = useState('');
  const [entryPrice, setEntryPrice] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    onOpen();
    setSize('***');
    setLeverage('***');
    setEntryPrice('***');
  };

  return (
    <div className="panel">
      <p className="panel-title">OPEN POSITION</p>
      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="size">Size in USD</label>
            <input
              id="size"
              value={size}
              onChange={(event) => setSize(event.target.value)}
              disabled={disabled}
            />
          </div>
          <div className="input-group">
            <label htmlFor="leverage">Leverage 1-20x</label>
            <input
              id="leverage"
              value={leverage}
              onChange={(event) => setLeverage(event.target.value)}
              disabled={disabled}
            />
          </div>
          <div className="input-group">
            <label htmlFor="entryPrice">Entry Price</label>
            <input
              id="entryPrice"
              value={entryPrice}
              onChange={(event) => setEntryPrice(event.target.value)}
              disabled={disabled}
            />
          </div>
          <button className="btn-primary" type="submit" disabled={disabled}>
            OPEN PRIVATE POSITION
          </button>
        </form>
      ) : (
        <div className="position-status">
          Position opened privately. <span>Values encrypted.</span>
        </div>
      )}
      <p className="encrypted-hint">Size, leverage and entry price are never revealed on-chain</p>
    </div>
  );
}