use borsh::{BorshDeserialize, BorshSerialize};
use serde::{Deserialize, Serialize};

#[derive(Clone, Debug, BorshSerialize, BorshDeserialize, Serialize, Deserialize)]
pub struct RiskCheckInput {
    pub position_size: i64,
    pub leverage: i64,
    pub entry_price: i64,
    pub current_price: i64,
}

#[derive(Clone, Debug, BorshSerialize, BorshDeserialize, Serialize, Deserialize)]
pub struct SettlementInput {
    pub position_size: i64,
    pub entry_price: i64,
    pub exit_price: i64,
    pub leverage: i64,
}