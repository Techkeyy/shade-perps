use crate::math::compute_pnl;
use crate::types::SettlementInput;

pub fn evaluate_settlement(input: &SettlementInput) -> i64 {
    if input.entry_price == 0 { return 0; }
    compute_pnl(input.position_size, input.entry_price, input.exit_price, input.leverage)
}