import { PublicKey } from "@solana/web3.js";
import { Program } from "@coral-xyz/anchor";
import type { MarketState } from "../types";
export async function getMarket(program: Program, symbol: string): Promise<MarketState | null> {
  const [pda] = PublicKey.findProgramAddressSync([Buffer.from("market_account"), Buffer.from(symbol)], program.programId);
  try {
    const raw = await (program.account as any).marketAccount.fetch(pda);
    return { symbol: raw.symbol as string, currentPrice: raw.currentPrice.toNumber(), isActive: raw.isActive as boolean };
  } catch { return null; }
}
