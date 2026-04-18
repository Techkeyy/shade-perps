import { EncryptedPositionPayload, RiskState, PositionState } from "../types";
export function serializeEncryptedPayload(payload: EncryptedPositionPayload): Buffer {
  const buf = Buffer.allocUnsafe(32 + 4 + payload.encryptedBlob.length);
  Buffer.from(payload.ephemeralPublicKey).copy(buf, 0);
  buf.writeUInt32LE(payload.encryptedBlob.length, 32);
  Buffer.from(payload.encryptedBlob).copy(buf, 36);
  return buf;
}
export function deserializeRiskState(raw: any): RiskState {
  if ("safe" in raw) return "SAFE";
  if ("warning" in raw) return "WARNING";
  if ("danger" in raw) return "DANGER";
  throw new Error("Unknown risk state: " + JSON.stringify(raw));
}
export function deserializePositionAccount(raw: any): PositionState {
  return {
    owner: raw.owner.toString(),
    riskState: deserializeRiskState(raw.riskState),
    realizedPnl: raw.realizedPnl != null ? raw.realizedPnl.toNumber() : null,
    isSettled: raw.isSettled as boolean,
    computationRequestId: raw.computationRequestId.toString(),
  };
}
