# Shade — Private Perpetuals on Solana

Your positions. Your edge. Encrypted.

Shade is a private perpetuals trading terminal on Solana designed to hide the sensitive parts of trading that create copy-trading, front-running, and targeted liquidation risk. Traders can open positions and monitor risk without exposing their size, leverage, or liquidation threshold on-chain, while still getting a clean, real-time terminal experience.

## How Arcium Is Used
Shade uses Arcium as the confidential execution layer for all sensitive perps logic. Position data, order inputs, margin health, liquidation checks, and settlement math are all processed inside MPC circuits using encrypted inputs, so neither the program nor the chain ever decrypts user trade details. The only outputs that leave the confidential computation are a coarse risk state (SAFE / WARNING / DANGER) and the final realized PnL at settlement.

## Architecture
```text
User
  -> Client Encryption (x25519 + RescueCipher)
  -> Anchor Program (Solana)
  -> Arcium MPC Circuit
  -> Callback
  -> UI (Risk State / PnL only)
```

## Features
- Encrypted position opening
- Private risk dashboard (SAFE / WARNING / DANGER)
- Private liquidation checks
- Settlement with PnL reveal only
- Demo market feed

## Getting Started
### Prerequisites
- Rust + Anchor CLI 0.30.x
- Node.js 18+ and pnpm
- Solana CLI + local validator

### Install
```bash
git clone <repo>
cd Shade
pnpm install
```

### Run Demo
```bash
solana-test-validator
anchor build && anchor deploy
pnpm dev
```

## Privacy Guarantees
| Data | Visible On-Chain | Visible To User |
| --- | --- | --- |
| Position size | Never | Never (encrypted) |
| Leverage | Never | Never (encrypted) |
| Entry price | Never | Never (encrypted) |
| Liquidation price | Never | Never (encrypted) |
| Risk state | Yes (coarse only) | Yes (SAFE/WARNING/DANGER) |
| Realized PnL | Yes (at settlement) | Yes (final only) |

## License
MIT