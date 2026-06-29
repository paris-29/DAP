# DAP — Smart Contract Specifications

## Contract 1: VaultManager

**File:** `contracts/vault_manager/src/lib.rs`
**Purpose:** Core savings vault logic — time-locked deposits with goal tracking.

### Data Structures
```rust
pub struct Vault {
    pub owner: Address,
    pub goal_name: String,       // e.g., "New Gaming Mouse"
    pub target_amount: i128,     // in stroops (1 XLM = 10_000_000 stroops)
    pub balance: i128,
    pub deadline: u64,           // Unix timestamp (seconds)
    pub created_at: u64,
    pub active: bool,
}
```

### Methods
| Method | Params | Returns | Description |
|--------|--------|---------|-------------|
| `create_vault` | owner, goal_name, target_amount, deadline | `VaultID (Bytes)` | Creates a new vault. Emits `vault_created` event. |
| `deposit` | vault_id, amount | `Status` | Add funds to vault. Emits `vault_deposit` event. Anyone can deposit into any vault. |
| `withdraw` | vault_id | `Status` | Withdraw full balance **only if** deadline has passed. Emits `vault_withdraw` event. |
| `get_vault` | vault_id | `Vault` | Read vault state. |
| `get_user_vaults` | owner | `Vec<VaultID>` | List all vault IDs for a user. |

### Events
- `vault_created` (owner: Address, vault_id: Bytes, goal_name: String, target: i128)
- `vault_deposit` (vault_id: Bytes, from: Address, amount: i128)
- `vault_withdraw` (vault_id: Bytes, to: Address, amount: i128)

### Security Rules
1. Only vault owner can withdraw
2. Withdraw only allowed after `deadline` timestamp
3. Anyone can deposit (parent, friends, self)
4. Vault cannot be deleted — funds are locked until deadline

---

## Contract 2: ChallengeEngine

**File:** `contracts/challenge_engine/src/lib.rs`
**Purpose:** DePIN challenge verification and boost rewards.

### Data Structures
```rust
pub struct Challenge {
    pub user: Address,
    pub challenge_type: u32,     // 0=GPS, 1=Steps, 2=QR, 3=Study
    pub proof_hash: Bytes,       // SHA-256 of proof JSON
    pub verified: bool,
    pub awarded: bool,
    pub created_at: u64,
}

pub struct BoostConfig {
    pub challenge_type: u32,
    pub boost_percentage: u32,   // e.g., 5 = 5% boost on deposit
    pub active: bool,
}
```

### Challenge Types
| ID | Type | Proof Format | Verification |
|----|------|-------------|-------------|
| 0 | GPS Check-in | `{lat, lng, radius, timestamp}` | Geofence check + non-spoof |
| 1 | Step Counter | `{count, date, device_id}` | Anti-replay + reasonable range |
| 2 | QR Scan | `{merchant_id, timestamp}` | Merchant whitelist |
| 3 | Study Timer | `{app, duration_min, timestamp}` | Screen time API |

### Methods
| Method | Params | Returns | Description |
|--------|--------|---------|-------------|
| `submit_challenge` | user, challenge_type, proof_hash | `ChallengeID` | Submit proof hash. Emits `challenge_submitted`. |
| `verify_challenge` | challenge_id | `Status` | Called by off-chain verifier. Sets `verified=true`. Emits `challenge_verified`. |
| `award_boost` | challenge_id, vault_id | `Status` | Calculate boost %, add to vault. Emits `boost_awarded`. |
| `get_user_challenges` | user | `Vec<Challenge>` | List all user challenges. |

### Boost Calculation
- Single challenge: 2% boost on next deposit
- Dual challenge (GPS + Steps same day): 5% boost
- Triple challenge: 10% boost

---

## Contract 3: IdentityRegistry (Stretch Goal)

**File:** `contracts/identity_registry/src/lib.rs`
**Purpose:** Portable savings-based financial identity.

### Data Structures
```rust
pub struct Identity {
    pub wallet: Address,
    pub age_range: u32,          // 0=13-15, 1=16-18
    pub parent_wallet: Option<Address>,
    pub savings_score: u32,      // 0-100
    pub vaults_completed: u32,
    pub total_challenges: u32,
    pub member_since: u64,
}
```

### Methods
| Method | Params | Returns | Description |
|--------|--------|---------|-------------|
| `register` | wallet, age_range | `Status` | Create identity. Emits `user_registered`. |
| `link_parent` | wallet, parent | `Status` | Link parent wallet. |
| `recalculate_score` | wallet | `u32` | Recompute savings score based on vaults + challenges. |
| `get_identity` | wallet | `Identity` | Read identity. |

### Score Formula (P1)
```
score = min(100,
    vaults_completed * 10 +
    min(challenges_completed, 20) * 2 +
    savings_consistency_bonus  // streak-based
)
```

---

## Deployment

### Prerequisites
- Rust with `wasm32-unknown-unknown` target
- Stellar CLI (`cargo install stellar-cli`)
- Funded testnet account

### Deploy
```bash
# Build contract
cd contracts/vault_manager
cargo build --target wasm32-unknown-unknown --release

# Deploy
stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/vault_manager.wasm \
  --source <YOUR_SECRET_KEY> \
  --network testnet

# Copy the printed contract ID to .env.local
```

### Test
```bash
cd contracts/vault_manager && cargo test
cd contracts/challenge_engine && cargo test
```
