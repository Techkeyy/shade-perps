// FILE: Desktop/ShadowGrid/client/src/transactions/openPosition.ts

// Use Buffer for PDA seed serialization.
import { Buffer } from "buffer";

// Use Anchor primitives for Program and BN.
import { BN, Program } from "@coral-xyz/anchor";

// Use Solana primitives for PDA derivation and program accounts.
import { PublicKey, SystemProgram } from "@solana/web3.js";

// Import the client config.
import { config } from "../config";

// Import the position input type.
import type { PositionInput } from "../types";

// Import the encryption and serialization helpers.
import { encryptPositionInput } from "../arcium/encryption";
import { serializeEncryptedPayload } from "../arcium/serialization";

// Open a private position and return the transaction signature.
export async function openPosition(
  program: Program,
  wallet: { publicKey: PublicKey; signTransaction: Function },
  input: PositionInput,
  marketSymbol: string,
): Promise<string> {
  // Generate a demo MXE public key placeholder.
  const mxePublicKey = new Uint8Array(32).fill(1);
  // TODO: fetch real MXE public key from Arcium infrastructure

  // Encrypt the position input before it reaches the chain.
  const encryptedPayload = await encryptPositionInput(input, mxePublicKey);

  // Serialize the encrypted payload into a single instruction buffer.
  const payloadBuffer = serializeEncryptedPayload(encryptedPayload);

  // Parse the configured circuit id into a BN.
  const circuitId = new BN(config.ARCIUM_CIRCUIT_ID.toString());

  // Parse the configured queue id into a BN.
  const queueId = new BN(config.ARCIUM_QUEUE_ID.toString());

  // Encode the market PDA seed prefix.
  const marketSeed = Buffer.from("market_account");

  // Encode the market symbol as bytes.
  const symbolSeed = Buffer.from(marketSymbol, "utf8");

  // Derive the market PDA using the program id.
  const [marketPda] = PublicKey.findProgramAddressSync(
    [marketSeed, symbolSeed],
    program.programId,
  );

  // Serialize the queue id into the PDA seed bytes.
  const queueIdSeed = queueId.toArrayLike(Buffer, "le", 8);

  // Encode the position PDA seed prefix.
  const positionSeed = Buffer.from("position_account");

  // Derive the position PDA using owner, market, and queue id.
  const [positionPda] = PublicKey.findProgramAddressSync(
    [positionSeed, wallet.publicKey.toBuffer(), marketPda.toBuffer(), queueIdSeed],
    program.programId,
  );

  // Build and send the open position instruction.
  const signature = await program.methods
    .openPosition(payloadBuffer, circuitId, queueId)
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
