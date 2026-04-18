pub fn compute_margin(position_size: i64, leverage: i64) -> i64 {
    if leverage == 0 { return 0; }
    position_size.checked_div(leverage).unwrap_or(0)
}
pub fn compute_exposure(position_size: i64, current_price: i64, entry_price: i64) -> i64 {
    if entry_price == 0 { return 0; }
    position_size.checked_mul(current_price).unwrap_or(0).checked_div(entry_price).unwrap_or(0)
}
pub fn compute_margin_ratio(margin: i64, exposure: i64) -> i64 {
    if exposure == 0 { return 0; }
    margin.checked_mul(100).unwrap_or(0).checked_div(exposure).unwrap_or(0)
}
pub fn compute_pnl(position_size: i64, entry_price: i64, exit_price: i64, leverage: i64) -> i64 {
    if entry_price == 0 { return 0; }
    let delta = exit_price.checked_sub(entry_price).unwrap_or(0);
    let exposure = position_size.checked_mul(delta).unwrap_or(0).checked_div(entry_price).unwrap_or(0);
    exposure.checked_mul(leverage).unwrap_or(0)
}