// FILE: Desktop/ShadowGrid/client/src/transactions/requestSettlement.ts

// Use Anchor primitives for Program and BN.
import { BN, Program } from "@coral-xyz/anchor";

// Use Solana primitives for account metas.
import { PublicKey, SystemProgram } from "@solana/web3.js";

// Import the client config.
import { config } from "../config";

// Queue a settlement computation so Arcium can reveal the realized PnL.
export async function requestSettlement(
  program: Program,
  wallet: { publicKey: PublicKey },
  positionPda: PublicKey,
  marketPda: PublicKey,
): Promise<string> {
  // Parse the configured circuit id into a BN.
  const circuitId = new BN(config.ARCIUM_CIRCUIT_ID.toString());

  // Use a timestamp-based queue id for the settlement request.
  const queueId = new BN(Date.now());

  // Build and send the settlement instruction.
  const signature = await program.methods
    .requestSettlement(circuitId, queueId)
    .accounts({
      owner: wallet.publicKey,
      marketAccount: marketPda,
      positionAccount: positionPda,
      arciumProgram: PublicKey.default,
      systemProgram: SystemProgram.programId,
    })
    .rpc();

  // Return the confirmed transaction signature.
  return signature;
}
