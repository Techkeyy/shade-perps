// FILE: Desktop/ShadowGrid/client/src/arcium/encryption.ts

// Use Buffer for byte packing.
import { Buffer } from "buffer";

// Use TweetNaCl for x25519-style key exchange and key generation.
import nacl from "tweetnacl";

// Import the client-side position input types.
import type { EncryptedPositionPayload, PositionInput } from "../types";

// Convert a number into an 8-byte little-endian buffer using BigInt.
function numberToLeBytes(value: number): Buffer {
  // Coerce the input into a bigint so we can write signed i64 values.
  const bigintValue = BigInt(Math.trunc(value));

  // Allocate the fixed-width i64 buffer.
  const buffer = Buffer.alloc(8);

  // Write the signed integer in little-endian format.
  buffer.writeBigInt64LE(bigintValue);

  // Return the packed bytes.
  return buffer;
}

// Encrypt a single i64 field by XOR-ing it with the shared secret.
function encryptField(value: number, sharedSecret: Uint8Array): Uint8Array {
  // Convert the numeric value into its 8-byte little-endian representation.
  const plainBytes = numberToLeBytes(value);

  // Allocate the encrypted output buffer.
  const encrypted = Buffer.alloc(8);

  // TODO: replace XOR with RescueCipher from @arcium-hq/client
  for (let index = 0; index < 8; index += 1) {
    // XOR the plaintext byte with the shared secret byte at the matching position.
    encrypted[index] = plainBytes[index] ^ sharedSecret[index % 32];
  }

  // Return the encrypted field bytes.
  return new Uint8Array(encrypted);
}

// Encrypt the four position fields before they leave the browser.
export async function encryptPositionInput(
  input: PositionInput,
  mxePublicKey: Uint8Array,
): Promise<EncryptedPositionPayload> {
  // Generate an ephemeral x25519 keypair for this encryption session.
  const ephemeralKeyPair = nacl.box.keyPair();

  // Derive the shared secret between the ephemeral secret key and the MXE public key.
  const sharedSecret = nacl.scalarMult(ephemeralKeyPair.secretKey, mxePublicKey);

  // Encrypt the position size field.
  const sizeEnc = encryptField(input.size, sharedSecret);

  // Encrypt the leverage field.
  const leverageEnc = encryptField(input.leverage, sharedSecret);

  // Encrypt the entry price field.
  const entryPriceEnc = encryptField(input.entryPrice, sharedSecret);

  // Encrypt the current price field.
  const currentPriceEnc = encryptField(input.currentPrice, sharedSecret);

  // Concatenate the encrypted fields into the final payload blob.
  const encryptedBlob = Buffer.concat([
    Buffer.from(sizeEnc),
    Buffer.from(leverageEnc),
    Buffer.from(entryPriceEnc),
    Buffer.from(currentPriceEnc),
  ]);

  // Return the encrypted blob and ephemeral public key.
  return {
    encryptedBlob: new Uint8Array(encryptedBlob),
    ephemeralPublicKey: new Uint8Array(ephemeralKeyPair.publicKey),
  };
}

// Encrypt only the exit price for settlement.
export async function encryptSettlementInput(
  exitPrice: number,
  mxePublicKey: Uint8Array,
): Promise<Uint8Array> {
  // Generate a fresh ephemeral x25519 keypair for the settlement request.
  const ephemeralKeyPair = nacl.box.keyPair();

  // Derive a shared secret with the MXE public key.
  const sharedSecret = nacl.scalarMult(ephemeralKeyPair.secretKey, mxePublicKey);

  // Encrypt the exit price using the placeholder XOR cipher.
  const exitPriceEnc = encryptField(exitPrice, sharedSecret);

  // Pack the ephemeral public key and encrypted exit price into a single buffer.
  const packed = Buffer.concat([
    Buffer.from(ephemeralKeyPair.publicKey),
    Buffer.from(exitPriceEnc),
  ]);

  // Return the packed settlement payload.
  return new Uint8Array(packed);
}
