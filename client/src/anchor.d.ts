declare module "@coral-xyz/anchor" {
  import { PublicKey } from "@solana/web3.js";
  import { Buffer } from "buffer";

  export class BN {
    constructor(value: string | number | bigint);
    toString(): string;
    toArrayLike<T extends Buffer>(Type: typeof Buffer, endian: "le" | "be", length: number): T;
  }

  export interface Program {
    programId: PublicKey;
    account: any;
    methods: any;
  }
}