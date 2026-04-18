import { Connection } from "@solana/web3.js";
export interface Config {
  SOLANA_RPC_URL: string;
  SHADOWGRID_PROGRAM_ID: string;
  ARCIUM_CIRCUIT_ID: string;
  ARCIUM_QUEUE_ID: string;
  DEMO_MARKET_SYMBOL: string;
}
function requiredEnv(key: keyof Config): string {
  const value = process.env[key];
  if (value === undefined) throw new Error("Missing env var: " + key);
  return value;
}
export const config: Config = {
  SOLANA_RPC_URL: requiredEnv("SOLANA_RPC_URL"),
  SHADOWGRID_PROGRAM_ID: requiredEnv("SHADOWGRID_PROGRAM_ID"),
  ARCIUM_CIRCUIT_ID: requiredEnv("ARCIUM_CIRCUIT_ID"),
  ARCIUM_QUEUE_ID: requiredEnv("ARCIUM_QUEUE_ID"),
  DEMO_MARKET_SYMBOL: requiredEnv("DEMO_MARKET_SYMBOL"),
};
export function getConnection(): Connection {
  return new Connection(config.SOLANA_RPC_URL, "confirmed");
}
