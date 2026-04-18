// FILE: Desktop/ShadowGrid/client/src/transactions/requestRiskCheck.ts

// Use Anchor primitives for Program and BN.
import { BN, Program } from "@coral-xyz/anchor";

// Use Solana primitives for account metas.
import { PublicKey, SystemProgram } from "@solana/web3.js";

// Import the client config.
import { config } from "../config";

// Queue a fresh confidential risk recomputation for an existing position.
export async function requestRiskCheck(
  program: Program,
  wallet: { publicKey: PublicKey },
  positionPda: PublicKey,
  marketPda: PublicKey,
): Promise<string> {
  // Parse the configured circuit id into a BN.
  const circuitId = new BN(config.ARCIUM_CIRCUIT_ID.toString());

  // Use a timestamp-based queue id for the new computation request.
  const queueId = new BN(Date.now());

  // Build and send the risk-check instruction.
  const signature = await program.methods
    .requestRiskCheck(circuitId, queueId)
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
