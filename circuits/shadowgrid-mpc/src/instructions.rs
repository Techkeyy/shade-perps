use crate::risk::evaluate_risk;
use crate::settlement::evaluate_settlement;
use crate::types::{RiskCheckInput, SettlementInput};

pub fn risk_check(input: RiskCheckInput) -> u8 {
    evaluate_risk(&input)
}
pub fn settlement(input: SettlementInput) -> i64 {
    evaluate_settlement(&input)
}