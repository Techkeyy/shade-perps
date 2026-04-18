use crate::math::{compute_margin, compute_exposure, compute_margin_ratio};
use crate::types::RiskCheckInput;

pub fn classify_risk(margin_ratio: i64) -> u8 {
    if margin_ratio >= 20 { 0 }
    else if margin_ratio >= 10 { 1 }
    else { 2 }
}
pub fn evaluate_risk(input: &RiskCheckInput) -> u8 {
    let margin = compute_margin(input.position_size, input.leverage);
    let exposure = compute_exposure(input.position_size, input.current_price, input.entry_price);
    let ratio = compute_margin_ratio(margin, exposure);
    classify_risk(ratio)
}