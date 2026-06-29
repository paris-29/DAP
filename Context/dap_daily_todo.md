# DAP — Daily Todo Tracker (Level 4)

## How to use: Check off items as you complete them. I'm here to help you every day.

---

### 🔲 BEFORE BUILDING (Do Now)
- [ ] Create GitHub repo: `paris-29/dap-stellar`
- [ ] Scaffold: `npm create vite@latest dap-stellar -- --template react-ts`
- [ ] Install deps: `npm i @stellar/freighter-api @stellar/stellar-sdk @tanstack/react-query lucide-react`
- [ ] Init Rust project: `cargo init contracts/vault_manager --lib`
- [ ] Set up GitHub Actions (`.github/workflows/build.yml`)
- [ ] Deploy blank site to Cloudflare Pages

---

### 📅 WEEK 1: Foundation (July 4 – July 10)

**Goal:** User can connect wallet → create vault → deposit → see progress

| Day | Task | Done? |
|-----|------|-------|
| Day 1 | Skeleton repo + directories + CI | ☐ |
| Day 2 | Freighter connect/disconnect + testnet check | ☐ |
| Day 3 | VaultManager Rust contract + cargo test | ☐ |
| Day 4 | Deploy contract to testnet | ☐ |
| Day 5 | Create Vault UI (form + tx rail) | ☐ |
| Day 6 | Dashboard page (vault list + progress bars) | ☐ |
| Day 7 | Deposit flow + optimistic updates | ☐ |

---

### 📅 WEEK 2: DePIN Challenges (July 11 – July 17)

**Goal:** Users can complete challenges to boost savings + mobile works

| Day | Task | Done? |
|-----|------|-------|
| Day 8 | ChallengeEngine contract + tests | ☐ |
| Day 9 | GPS check-in challenge (browser geo) | ☐ |
| Day 10 | Step counter challenge | ☐ |
| Day 11 | Off-chain verification Node.js server | ☐ |
| Day 12 | Mobile responsive pass (360px-1440px) | ☐ |
| Day 13 | Onboarding flow (welcome → create → challenge) | ☐ |
| Day 14 | **🚀 Onboard 10 friends! Collect feedback** | ☐ |

---

### 📅 WEEK 3: Polish + Submission (July 18 – July 25)

**Goal:** Production quality + all submission materials ready

| Day | Task | Done? |
|-----|------|-------|
| Day 15 | Analytics (page views, vault creates, challenges) | ☐ |
| Day 16 | Error monitoring + error boundaries | ☐ |
| Day 17 | Performance (lazy loading, bundle size, Lighthouse) | ☐ |
| Day 18 | User feedback form (3 questions → 10 responses) | ☐ |
| Day 19 | Full documentation + screenshots | ☐ |
| Day 20 | Record demo video (3-5 min walkthrough) | ☐ |
| Day 21 | **📦 Submit Level 4 package!** | ☐ |

---

### 🔥 STRETCH GOALS
- [ ] Parent wallet linking & allowance
- [ ] Leaderboard
- [ ] IdentityRegistry contract
- [ ] School pilot mode

---

## Quick Reference

**Contracts to write:**
1. `contracts/vault_manager/` — VaultManager (create, deposit, withdraw, get)
2. `contracts/challenge_engine/` — ChallengeEngine (submit, verify, award)
3. `contracts/identity_registry/` — IdentityRegistry (P1, optional)

**Deploy commands:**
```bash
stellar contract deploy --wasm target/wasm32-unknown-unknown/release/vault_manager.wasm --source <KEY> --network testnet
```

**Live URL:** https://dap-stellar.pages.dev (after setup)

**Wallet:** Freighter browser extension on TESTNET
