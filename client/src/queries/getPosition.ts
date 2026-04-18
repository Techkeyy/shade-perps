import { PublicKey } from "@solana/web3.js";
import { Program } from "@coral-xyz/anchor";
import type { PositionState } from "../types";
import { deserializePositionAccount } from "../arcium/serialization";
export async function getPosition(program: Program, positionPda: PublicKey): Promise<PositionState | null> {
  try {
    const raw = await (program.account as any).positionAccount.fetch(positionPda);
    return deserializePositionAccount(raw);
  } catch { return null; }
}
