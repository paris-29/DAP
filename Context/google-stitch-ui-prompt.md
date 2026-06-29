# Google Stitch Prompt: DAP Mobile App UI

Create a polished mobile app UI project for **DAP**, a teen-first money app for India.

DAP stands for a practical, social, futuristic wallet for Indian teens. It helps teens save pocket money, pay friends, split expenses, track local spending, complete real-world challenges, and build a portable savings identity. The app should feel like a modern Gen Z money product, not a boring bank app and not a crypto trading app.

## Assets I Will Upload

Use the uploaded assets as core brand elements:

- **DAP wordmark / logo**: use in splash, onboarding, navbar, and profile.
- **DAP hollow wordmark**: use as a subtle oversized background mark, never as the only readable logo.
- **DAP lockup white**: use in headers and branded empty states.
- **Adam no-background character**: use as a hero/avatar/guide character in onboarding and positive success states.
- **Phone mockup / coin / poster assets**: use as supporting visuals only where they help explain the product.
- **Brand guide**: follow its colors, tone, typography, icon style, and glow treatment.

If an asset is transparent, place it directly into the UI with soft shadows or glow. Do not put every asset inside cards. Use the character and logo sparingly so the app still feels usable.

## Brand Style

Use this visual direction:

- Dark futuristic base: almost black backgrounds, charcoal panels, subtle glass layers.
- Accent colors:
  - Void black: `#0A0A0A`
  - Charcoal: `#1A1A1A`
  - Slate: `#2A2A2A`
  - White: `#FFFFFF`
  - Neon green: `#00F07A`
  - Vivid purple: `#A25FFF`
  - Electric blue: `#5865FF`
- Typography: use **Sora** or the closest modern rounded sans-serif. Bold for headings, medium/regular for body.
- Mood: energetic, bold, connected, trusted.
- UI style: dark glass, soft glow, clean line icons, compact rounded elements, premium mobile fintech feel.
- Corners: use friendly but controlled rounding. Cards can be rounded, but avoid overly bubbly toy-like UI.
- Layout: spacious enough for teens, but still practical. Screens should be scannable and action-focused.

Do not create a marketing landing page. Create the actual mobile app screens.

## Product Context

DAP is built for Indian teens aged 13-18 who receive pocket money and want to save for goals like a phone, gaming setup, trip, sneakers, bike accessories, or school events.

Parents can add allowance, view progress, and approve or recover vaults, but the app must not feel parental or controlling. Teens should feel ownership.

The app can use Stellar/Soroban behind the scenes for low-fee micro-transactions and smart vaults, but the UI should not overload users with blockchain terminology. Use simple language like "Vault", "Locked until", "Boost", "Parent linked", "Savings score", and "History".

## Screen Size

Design for a modern Android phone:

- Primary frame: `393 x 852`
- Also ensure it can adapt to `360 x 800`
- Safe areas included
- Thumb-friendly bottom navigation

## Navigation

Create a bottom tab bar with 5 tabs:

1. Home
2. Vaults
3. Pay
4. Challenges
5. Profile

Use clean minimal icons. The active tab should use neon green with a soft glow. Inactive tabs should be light gray.

## Required Screens

Create a complete set of high-fidelity mobile screens:

### 1. Splash Screen

Purpose: first app launch.

Layout:

- Full dark background with subtle green/purple/blue glow.
- Center DAP logo/lockup.
- Small tagline near bottom: "Together. Anytime. Purpose."
- Optional Adam character silhouette or subtle DAP hollow mark in the background.

Feel:

- Premium, clean, fast, futuristic.

### 2. Onboarding Screen

Purpose: explain the product in one strong screen.

Headline:

> Money habits that start before 18.

Supporting copy:

> Save pocket money, split plans, complete challenges, and build your first financial identity.

Primary CTA:

> Get Started

Secondary CTA:

> I already have an account

Visual:

- Use Adam no-bg character with DAP glow.
- Include small floating chips around him: "Rs 10 saved", "5 day streak", "Parent linked", "Goal boost".

### 3. Home Dashboard

Purpose: default logged-in screen.

Show:

- Header: "Hey Aarav" with small avatar and notification icon.
- Total balance: "Rs 1,240"
- Small status line: "Available Rs 640 | Locked Rs 600"
- Main card: active saving goal progress.
  - Goal: "New Phone"
  - Target: "Rs 8,000"
  - Current: "Rs 2,450"
  - Progress ring or bar: 31%
  - Deadline: "Locked until 12 Aug"
- Quick action row:
  - Add Money
  - Save
  - Split
  - Pay
- Today panel:
  - "Complete 1 challenge to unlock a 2% boost"
  - CTA: "Start challenge"
- Recent activity list:
  - "Saved Rs 50 to New Phone"
  - "Split snacks with Rohan"
  - "Parent added Rs 300 allowance"

Visual tone:

- This should be the most important screen. Make it feel like a real app dashboard, not a concept poster.

### 4. Vaults Screen

Purpose: list all saving goals.

Show:

- Header: "Vaults"
- CTA button: "Create"
- Summary strip:
  - "3 active"
  - "Rs 600 locked"
  - "12 day streak"
- Vault cards:
  - New Phone: Rs 2,450 / Rs 8,000, 31%, locked until 12 Aug
  - Goa Trip: Rs 900 / Rs 3,500, 26%, unlocked in 24 days
  - Gaming Mouse: Rs 700 / Rs 1,200, 58%, unlocked soon
- Each vault card should show:
  - goal icon or image
  - amount saved
  - progress bar
  - lock status
  - small boost badge if active

### 5. Create Vault Screen

Purpose: let teen create a savings goal.

Fields:

- Goal name
- Target amount in rupees
- Save by date
- Lock type:
  - Soft lock
  - Hard lock
- Parent visibility toggle
- Optional note

Show a live preview card:

- "You are saving Rs 8,000 for New Phone"
- "Suggested daily save: Rs 67"

Primary CTA:

> Create Vault

Keep the form clean and mobile-friendly. Use segmented controls, toggles, and date chips.

### 6. Vault Detail Screen

Purpose: deep view for one goal.

Use example goal:

- New Phone
- Rs 2,450 saved out of Rs 8,000
- 31% complete
- Locked until 12 Aug
- 37 days left

Show:

- Large progress ring or strong progress bar.
- Action buttons:
  - Add money
  - Boost
  - Share goal
- Timeline:
  - "Rs 50 saved today"
  - "2% boost earned"
  - "Parent matched Rs 100"
- Rule card:
  - "Withdrawals unlock after 12 Aug"
  - "Parent can recover account, not withdraw funds"

The language should build trust without sounding legal.

### 7. Pay / Split Screen

Purpose: everyday money utility beyond saving.

Show:

- Header: "Pay & Split"
- Two large actions:
  - Send Money
  - Split Bill
- Contact row with friends:
  - Rohan
  - Diya
  - Kabir
  - Meera
- Active split card:
  - "After-school snacks"
  - Total: Rs 420
  - You paid: Rs 420
  - Rohan owes Rs 140
  - Diya owes Rs 140
  - Kabir owes Rs 140
- CTA: "Remind friends"

Make this screen feel social and useful, not like a bank transfer form.

### 8. Challenges Screen

Purpose: DePIN-style real-world challenges that reward saving discipline.

Show:

- Header: "Challenges"
- Streak card:
  - "5 day streak"
  - "Complete one today to keep it alive"
- Challenge cards:
  - Walk 5,000 steps: +2% boost
  - Study 45 minutes: +2% boost
  - Check in near school: +1% boost
  - Scan partner QR: +3% boost
- Each challenge card should show:
  - icon
  - reward
  - status
  - CTA: Start / Verify / Done
- Anti-cheat trust note:
  - "Proof is checked before boosts are added"

Keep the tone playful but credible.

### 9. Profile / Savings Identity Screen

Purpose: show teen's portable money profile.

Show:

- Profile header:
  - name: Aarav
  - handle: @aarav.dap
  - member since: Jun 2026
- DAP Score card:
  - Score: 72
  - Label: "Building discipline"
  - Progress to next level
- Stats:
  - Rs 7,200 saved
  - 14 challenges completed
  - 4 vaults completed
  - 18 week streak
- Parent link card:
  - "Parent linked"
  - "Recovery enabled"
- Settings rows:
  - Wallet
  - Parent Access
  - Privacy
  - Help

This screen should feel aspirational: the teen is building a future money identity.

### 10. Parent View Screen

Purpose: secondary mode for a parent.

Show:

- Header: "Aarav's progress"
- Allowance card:
  - "Monthly allowance: Rs 1,500"
  - Next transfer: 1 Jul
- Vault progress:
  - New Phone, Goa Trip, Gaming Mouse
- Parent actions:
  - Add allowance
  - Match savings
  - Freeze recovery
- Insight:
  - "Aarav saved 4 times this week"

Important:

- Parent can support, match, recover, and view progress.
- Parent cannot casually withdraw the teen's funds.
- Make this clear in soft UI language.

## Components To Design

Create reusable components:

- Balance card
- Vault card
- Progress ring
- Progress bar
- Boost badge
- Parent linked badge
- Challenge card
- Friend/contact chip
- Transaction row
- Bottom navigation
- Primary/secondary buttons
- Form inputs
- Toggle controls
- Segmented control
- Empty state
- Success confirmation modal

## Copy Style

Use short, direct, teen-friendly copy. Avoid corporate banking language.

Good examples:

- "Lock it for your goal"
- "Boost unlocked"
- "Save Rs 50 today"
- "Split snacks"
- "Parent linked"
- "Recovery enabled"
- "Your money stays yours"

Avoid:

- "Institutional compliance dashboard"
- "Cryptocurrency portfolio"
- "DeFi yield"
- "Asset management"
- "KYC verification journey"

## Important UX Rules

- The app must look trustworthy enough for parents and exciting enough for teens.
- Avoid making the UI look like a trading app.
- Do not use candlestick charts, token price charts, NFT grids, or speculative crypto language.
- Keep blockchain in the background.
- Every screen should have a clear primary action.
- Use Indian rupee amounts everywhere.
- Use realistic teen examples and names.
- Make the product feel local to India without using stereotypes.
- Use enough contrast for readability on dark backgrounds.
- Make buttons thumb-friendly.
- Use bottom navigation consistently.
- Keep cards compact and information-rich.

## Output Expectations

Generate high-fidelity mobile app UI screens, not wireframes.

The result should look like a product that could be built in Flutter or React Native:

- Consistent design system
- Realistic spacing
- Clear hierarchy
- Dark premium visual language
- Neon green primary actions
- Purple/blue secondary accents
- DAP logo and character used tastefully
- Screens connected as a coherent app flow

Start by creating the DAP mobile app project and generating the full screen set above.
