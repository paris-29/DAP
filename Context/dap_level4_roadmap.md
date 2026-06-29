# DAP — Level 4 (Green Belt) Build Roadmap

## Project: DAP (DePIN-powered Micro-Savings for Indian Teens)
## Builder: Paris Kulkarni (16, Pune)
## Timeline: 21 Days (July 4 – July 25, 2026)

---

## 1. FEATURE BREAKDOWN

### 🔷 COMMON FEATURES (Every Stellar dApp needs these)
| # | Feature | What it is | Priority |
|---|---------|------------|----------|
| C1 | Wallet Connection (Freighter) | Connect/disconnect Freighter wallet, detect testnet, show account | P0 |
| C2 | Stellar Testnet Integration | RPC connection to soroban-testnet, Friendbot funding | P0 |
| C3 | Smart Contract Deployment | Deploy Rust Soroban contracts to testnet | P0 |
| C4 | Transaction Status Rail | Simulate → Sign → Submit → Pending → Success → Failed | P0 |
| C5 | Error Handling | Wallet not found, rejected tx, insufficient balance, network errors | P0 |
| C6 | Loading States | Skeleton loaders, spinner states, empty states | P0 |
| C7 | Mobile Responsive UI | Works on 360px–1440px, touch-friendly, safe areas | P0 |
| C8 | React/Vite Frontend | TypeScript, component tree, routing, state management | P0 |
| C9 | GitHub CI/CD | Automated build, test, deploy pipeline | P0 |
| C10 | README & Documentation | Setup guide, architecture, API, screenshots | P0 |
| C11 | Live Deployment | Deployed on Cloudflare Pages or similar | P0 |
| C12 | Analytics/Monitoring | Basic user analytics (page views, wallet connects, vault creates) | P1 |

### 🟢 UNIQUE FEATURES (What makes DAP different)
| # | Feature | What it is | Priority |
|---|---------|------------|----------|
| U1 | **Savings Vaults** | Time-locked savings goals with target amount & deadline. Only unlocks after deadline or goal reached. | P0 |
| U2 | **Goal Tracking UI** | Visual progress bar, days remaining, streak counter for each vault | P0 |
| U3 | **DePIN Challenge Engine** | Users complete real-world challenges (walk, visit place, study) to earn boost % on savings | P0 |
| U4 | **GPS Check-in Challenge** | Verify user is at a location (geofence) → award boost | P0 |
| U5 | **Step Counter Challenge** | Phone step count verification → award boost | P0 |
| U6 | **Challenge Proof Verification (Off-chain)** | Node.js service validates DePIN proofs (anti-spoof) | P0 |
| U7 | **Parent Wallet Linking** | Parent can co-sign vault creation, freeze if needed, but NOT withdraw | P1 |
| U8 | **Allowance System** | Parent sets recurring allowance → auto-deposits to vault | P1 |
| U9 | **Savings Score / Identity** | Score based on consistency, completed goals, challenge participation | P1 |
| U10 | **Leaderboard (Friends)** | Compare streaks & savings with friends (opt-in) | P1 |
| U11 | **Multi-modal Verification** | Require 2+ proof types for best boost (GPS + steps = more reward) | P1 |
| U12 | **School Pilot Mode** | Teacher creates class challenge, sees aggregate stats (no individual data) | P2 |

---

## 2. ROADMAP (Week-by-Week)

### WEEK 1 (July 4 – July 10): Foundation + Core Vaults
**Goal: Working app with wallet connect + vault creation on testnet**

| Day | Task | Details | Deliverable |
|-----|------|---------|-------------|
| Day 1 | **Repo setup** | Create `dap-stellar` repo on GitHub. Init Vite+React+TS project. Set up directories: `contracts/`, `src/`, `scripts/`, `docs/` | Public repo skeleton |
| Day 2 | **Wallet connection** | Integrate Freighter wallet kit. Test connect/disconnect/account switch on testnet. Handle errors (no wallet, wrong network) | Wallet works ✓ |
| Day 3 | **Soroban VaultManager contract** | Write Rust contract: `create_vault(owner, goal_name, target_amount, deadline)`, `deposit(vault_id)`, `withdraw(vault_id)`, `get_vault(vault_id)`. Time-lock logic — only allow withdraw after deadline. | Contract compiles + tests pass |
| Day 4 | **Contract deployment** | Deploy VaultManager to Stellar testnet. Write deploy script. Add contract ID to env vars. | Live contract on testnet |
| Day 5 | **Frontend: Create Vault** | Form UI: vault name, target amount (INR), deadline picker. Submit tx flow: simulate→sign→submit→status rail. | User can create a vault |
| Day 6 | **Frontend: Dashboard** | List user's vaults. Show progress bar (current/target). Show days remaining. Empty state when no vaults. | Dashboard shows vaults |
| Day 7 | **Frontend: Deposit flow** | Deposit button on each vault. Simulate→sign→submit flow. Optimistic UI update (show deposit immediately) | User can deposit |

### WEEK 2 (July 11 – July 17): DePIN Challenges + Mobile UI
**Goal: Challenges working + mobile responsive + 10 users**

| Day | Task | Details | Deliverable |
|-----|------|---------|-------------|
| Day 8 | **ChallengeEngine contract** | `submit_challenge(user, challenge_type, proof_hash)`, `verify_and_award(user, vault_id)`, `get_challenges(user)`. Store completed challenges. | Contract done |
| Day 9 | **GPS Check-in challenge** | Frontend: get GPS location via browser Geolocation API. Create proof JSON: `{lat, lng, radius, timestamp}`. Hash & send to contract. | GPS challenge works |
| Day 10 | **Step Counter challenge** | Use Web Step Counter API (or manual input for MVP). Create proof, hash, submit. | Step challenge works |
| Day 11 | **Off-chain verification service** | Node.js server: validate proof integrity, check geofence, detect anomalies (same location daily, impossible step counts). Return verified=true/false. | Verifier running |
| Day 12 | **Mobile responsive UI** | Test on multiple screen sizes. Fix touch targets, font sizes, bottom nav. Safe area insets. | Mobile friendly ✓ |
| Day 13 | **User onboarding flow** | Welcome screen → Connect wallet → Create first vault → First challenge. Tutorial tooltips. | Smooth onboarding |
| Day 14 | **Onboard 10 users** | Deploy to Cloudflare Pages. Share with 10 friends in Pune. Help them connect wallet, create vault, do challenges. Collect their feedback. | 10 users active |

### WEEK 3 (July 18 – July 25): Polish + Analytics + Submission
**Goal: Production quality + feedback + demo video**

| Day | Task | Details | Deliverable |
|-----|------|---------|-------------|
| Day 15 | **Analytics integration** | Add basic analytics: page views, wallet connects, vaults created, challenges done. Use a simple self-hosted or free tier. | Dashboard shows metrics |
| Day 16 | **Error monitoring** | Add error boundary, console error capture. Ensure all async errors show user-friendly messages. | Errors tracked |
| Day 17 | **Performance optimization** | Lazy load components. Optimize contract read caching (React Query). Reduce bundle size. | Lighthouse score ≥80 |
| Day 18 | **User feedback collection** | In-app feedback form (3 questions: 1. What do you like? 2. What's confusing? 3. What's missing?). Collect responses. | 10 feedback entries |
| Day 19 | **Documentation** | Complete README, architecture doc, screenshots (mobile + desktop), contract deployment guide. | Docs complete |
| Day 20 | **Demo video** | Record 3-5 min walkthrough: connect wallet → create vault → deposit → complete challenge → check dashboard. Upload to YouTube. | Demo video ready |
| Day 21 | **Submission package** | Compile all screenshots, contract address, user proof, feedback summary. Submit Level 4. | Submitted ✓ |

---

## 3. SMART CONTRACTS ARCHITECTURE

### Contract 1: VaultManager (Core)
```
Methods:
  create_vault(owner: Address, goal_name: String, target_amount: i128, deadline: u64) → VaultID
  deposit(vault_id: Bytes, amount: i128) → Status
  withdraw(vault_id: Bytes) → Status            // Only after deadline
  get_vault(vault_id: Bytes) → Vault             // name, target, balance, deadline, owner, created_at
  get_user_vaults(owner: Address) → Vec<VaultID>
  parent_freeze(vault_id: Bytes, parent: Address) → Status   // P1
```

### Contract 2: ChallengeEngine (DePIN)
```
Methods:
  submit_challenge(user: Address, challenge_type: u32, proof_hash: Bytes) → ChallengeID
  verify_challenge(challenge_id: Bytes, validator: Address) → Status
  award_boost(challenge_id: Bytes, vault_id: Bytes) → Status
  get_user_challenges(user: Address) → Vec<Challenge>
```

### Contract 3: IdentityRegistry (P1 - Week 3 if time)
```
Methods:
  register_user(wallet: Address, age_range: u32) → Status
  update_savings_score(wallet: Address) → u32
  get_identity(wallet: Address) → Identity  // score, vaults_count, completed_challenges, member_since
```

---

## 4. TECH STACK

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + TypeScript + Vite |
| UI Components | Lucide React + Custom CSS/Tailwind |
| Stellar SDK | @stellar/stellar-sdk v16 + @stellar/freighter-api |
| State/Caching | @tanstack/react-query |
| Smart Contracts | Rust + Soroban SDK |
| Off-chain Verifier | Node.js + Express |
| Deployment | Cloudflare Pages (frontend) + Railway/Render (verifier) |
| Analytics | Plausible or Umami (self-hosted) |
| Monitoring | Sentry (free tier) or custom error capture |
| CI/CD | GitHub Actions |
| Wallet | Freighter (browser extension) |

---

## 5. SUBMISSION CHECKLIST

### Required for Level 4 Green Belt:
- [ ] Public GitHub repository (dap-stellar)
- [ ] README with complete documentation
- [ ] Minimum 15+ meaningful commits
- [ ] Live demo link (Cloudflare Pages)
- [ ] Contract deployment address (testnet)
- [ ] Screenshots: Product UI, Mobile responsive, Analytics setup
- [ ] Demo video link (3-5 min walkthrough)
- [ ] Proof of 10+ user wallet interactions (screenshots of vaults created, deposits, challenges)
- [ ] User feedback summary (from 10 users)

### Smart Contract Requirements:
- [ ] Deployed on Stellar testnet
- [ ] Minimum 15+ meaningful commits
- [ ] Public GitHub repo

---

## 6. TODO LIST (Action Items)

### ⬜ IMMEDIATE (Before July 4)
- [ ] Create GitHub repo: `paris-29/dap-stellar`
- [ ] Set up Vite + React + TypeScript project
- [ ] Install dependencies (freighter-api, stellar-sdk, tanstack-query)
- [ ] Write basic VaultManager contract in Rust
- [ ] Set up GitHub Actions (build + test)
- [ ] Deploy to Cloudflare Pages (empty site first)

### ⬜ WEEK 1 (July 4-10)
- [ ] Wallet connect/disconnect flow
- [ ] VaultManager contract tests pass
- [ ] Deploy VaultManager to testnet
- [ ] Create Vault UI + transaction flow
- [ ] Dashboard page with vault list
- [ ] Deposit flow

### ⬜ WEEK 2 (July 11-17)
- [ ] ChallengeEngine contract
- [ ] GPS check-in challenge
- [ ] Step counter challenge
- [ ] Off-chain verification service
- [ ] Mobile responsive design
- [ ] Onboarding flow
- [ ] Onboard 10 users
- [ ] Collect feedback

### ⬜ WEEK 3 (July 18-25)
- [ ] Analytics integration
- [ ] Error monitoring
- [ ] Performance optimization
- [ ] User feedback form
- [ ] Complete documentation
- [ ] Record demo video
- [ ] Submit Level 4

### ⬜ STRETCH (If time permits)
- [ ] Parent wallet linking
- [ ] Allowance system
- [ ] Leaderboard
- [ ] IdentityRegistry contract
- [ ] School pilot mode

---

## 7. COMMIT PLAN (Target: 20-25 commits)

| # | Commit Message | Week |
|---|---------------|------|
| 1 | `init: scaffold Vite + React + TS project` | W1 |
| 2 | `feat: add Freighter wallet connection` | W1 |
| 3 | `feat: testnet integration with Friendbot funding` | W1 |
| 4 | `feat: VaultManager contract — create, deposit, withdraw` | W1 |
| 5 | `test: add VaultManager Rust tests` | W1 |
| 6 | `feat: deploy script for Soroban contracts` | W1 |
| 7 | `feat: create vault UI with form and tx rail` | W1 |
| 8 | `feat: dashboard page with vault list and progress` | W1 |
| 9 | `feat: deposit flow with optimistic UI` | W1 |
| 10 | `feat: ChallengeEngine contract — submit & verify` | W2 |
| 11 | `test: ChallengeEngine Rust tests` | W2 |
| 12 | `feat: GPS check-in challenge` | W2 |
| 13 | `feat: step counter challenge` | W2 |
| 14 | `feat: off-chain proof verification service` | W2 |
| 15 | `style: mobile responsive UI + safe areas` | W2 |
| 16 | `feat: onboarding flow with tooltips` | W2 |
| 17 | `fix: edge cases and error handling pass` | W2 |
| 18 | `ci: add analytics integration` | W3 |
| 19 | `fix: performance optimization + error monitoring` | W3 |
| 20 | `docs: add README, architecture, screenshots` | W3 |
| 21 | `docs: demo video and submission package` | W3 |

---

## 8. FILES TO SAVE TO PHONE (ClawDroid Output)
- `dap_level4_roadmap.md` ← this file
- `dap_level4_todo.md` ← simplified todo list for daily tracking
- `dap_contracts_overview.md` ← detailed contract specs
- `dap_submission_checklist.md` ← checklist tracker

---

*Built for Paris Kulkarni by pickles. Let's ship this, Master.*
