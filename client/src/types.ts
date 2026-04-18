/** Raw inputs the user enters in the trade ticket */
export interface PositionInput { size: number; leverage: number; entryPrice: number; currentPrice: number }
/** Encrypted blob and ephemeral key sent to the Anchor program */
export interface EncryptedPositionPayload { encryptedBlob: Uint8Array; ephemeralPublicKey: Uint8Array }
/** Coarse risk state revealed by Arcium MPC */
export type RiskState = "SAFE" | "WARNING" | "DANGER";
/** Final settlement output after Arcium reveals PnL */
export interface SettlementResult { realizedPnl: number; owner: string }
/** On-chain market state read from MarketAccount */
export interface MarketState { symbol: string; currentPrice: number; isActive: boolean }
/** Deserialized PositionAccount readable by the UI */
export interface PositionState { owner: string; riskState: RiskState; realizedPnl: number | null; isSettled: boolean; computationRequestId: string }
