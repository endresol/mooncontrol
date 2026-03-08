# Plan: Unstaking NFTs

## Goal
Allow users to unstake NFTs by clicking the green checkmark on hover. Track when they unstaked so rewards can be calculated based on actual days held, but don't let them claim until the month is over.

---

## How Staking & Rewards Currently Work

1. **Staking**: Inserts a row into `staking_holdings` with `snapshotDate` (when staked) and `holdingMonth` (previous month via `holdingMonth()` helper).
2. **Monthly snapshot script** (`scripts/update_user_staking_snapshot.ts`): Re-snapshots all staked users' wallets once a month, inserting new rows with the current month's `holdingMonth`.
3. **Reward calculation** (`scripts/calculate_rewards.ts`): Compares holdings across two consecutive `holdingMonth` values. For each token found in both months, it calculates `days = toSnapshot.snapshotDate - fromSnapshot.snapshotDate` and multiplies by a per-contract rate (60 for avatar, 45 for genesis, 10 for mutant).
4. **Key insight**: Rewards require the token to appear in **both** the "from" and "to" month snapshots. If a token only appears in one month, it gets zero reward.

---

## Design Decision: How to Handle Unstaking

### Option A — Add an `unstakedAt` column to `staking_holdings` ✅ (Recommended)

Add a nullable `unstaked_at` datetime column to `staking_holdings`.

**How it works:**
- When a user unstakes, set `unstaked_at = NOW()` on the **current holdingMonth's** row for that token+contract+address.
- The monthly snapshot script skips tokens where `unstaked_at IS NOT NULL` in the previous month (the token was unstaked, so don't re-snapshot it).
- The reward calculation script already compares two months' snapshots and calculates days between `snapshotDate` values. For unstaked tokens:
  - If the token has `unstaked_at` set on the "to" month row, use `unstaked_at` instead of `snapshotDate` to calculate days held. This gives partial-month rewards.
  - If there's no "to" month row at all (user unstaked and the snapshot script skipped it), the token simply gets zero reward — which is correct.

**Why this is best:**
- Minimal schema change (one new nullable column).
- No new tables.
- The existing reward script needs only a small tweak: use `unstaked_at ?? snapshotDate` as the "to" date.
- The snapshot script needs a small tweak: skip re-snapshotting tokens that were unstaked.
- Users can re-stake after unstaking — it just creates a new row for the new holding period.

### Option B — Delete the row on unstake (rejected)

Deleting the holding row would lose the staking history. The reward script wouldn't be able to calculate partial-month rewards. Bad.

### Option C — Separate `staking_events` table (rejected)

An event log table (stake/unstake events) is cleaner in theory but requires reworking the entire reward calculation pipeline. Overkill for this feature.

---

## Implementation Steps

### Step 1 — Schema migration: add `unstaked_at` column
**File:** `db/schema/stakingHoldings.ts`

- Add `unstakedAt: datetime("unstaked_at")` (nullable, defaults to null).
- Run `npm run db:generate` to create the migration.
- Run `npm run db:up` to apply locally.

### Step 2 — Create `unstakeNFT` function in `lib/staking.ts`
**File:** `lib/staking.ts`

- Export an async function `unstakeNFT(address, contract, tokenId)` that:
  1. Finds the current holdingMonth's row for this address+contract+tokenId where `unstakedAt IS NULL`.
  2. Updates it: `SET unstaked_at = NOW()`.
  3. Returns success/failure.

### Step 3 — Create `removeHolding` server action
**File:** `app/staking/server_actions.ts`

- Export an async function `removeHolding(tokenId, address, contract)` that:
  1. Validates the session (same pattern as `addHolding`).
  2. Validates address match + input format.
  3. Calls `unstakeNFT()`.
  4. Calls `revalidatePath("/")`.
  5. Returns `{ success: boolean, error?: string }`.

### Step 4 — Update `AvatarCard` hover interaction
**File:** `components/AvatarCard.tsx`

- Currently when staked: shows a green `CheckCircle` with a hover tooltip showing staked date.
- **Change**: On hover, show an "Unstake" button (e.g., an X icon or red circle) instead of/alongside the tooltip.
- On click of the unstake button, call `UnstakeClick()` prop (similar to existing `StakeClick()` prop).
- Add visual feedback: after unstaking, the card should update to show the "S" (stake) button again.

### Step 5 — Wire up `UnstakeClick` in `AvatarGrid`
**File:** `components/AvatarGrid.tsx`

- Add an `UnstakeClick` handler similar to `StakeClick`:
  1. Calls `removeHolding(tokenId, address, contract)` server action.
  2. Optimistically updates the avatar's `isStaked` to false in the local list (or rely on `revalidatePath` to refresh).

### Step 6 — Update snapshot script to skip unstaked tokens
**File:** `scripts/update_user_staking_snapshot.ts`

- When inserting new snapshot rows, check if the token was unstaked in the previous month (`unstaked_at IS NOT NULL`). If so, skip it.
- Alternatively, handle this in `snapshotWallet()` in `lib/staking.ts`: before inserting, filter out tokens that have an `unstakedAt` value in the most recent holding row.

### Step 7 — Update reward calculation for partial months
**File:** `scripts/calculate_rewards.ts`

- In `calculateRewardsForUser()`, when computing `daysHeld`:
  - Currently: `toHolding.snapshotDate - fromHolding.snapshotDate`
  - Change to: `(toHolding.unstakedAt ?? toHolding.snapshotDate) - fromHolding.snapshotDate`
- This gives partial-month rewards for tokens unstaked mid-month.

---

## Claiming Rules (no change needed)

The existing system already handles this correctly:
- Rewards are calculated by a monthly script (`calculate_rewards.ts`) run **after** the month ends.
- The `claimStatus` starts as `"unclaimed"` and users claim via `claimStakingReward()`.
- Unstaked tokens simply get fewer days in the reward calculation — no special claim logic needed.

---

## Files Modified (Summary)

| File | Action |
|------|--------|
| `db/schema/stakingHoldings.ts` | **EDIT** — Add `unstakedAt` column |
| `db/migrations/` | **NEW** — Generated migration file |
| `lib/staking.ts` | **EDIT** — Add `unstakeNFT()` function |
| `app/staking/server_actions.ts` | **EDIT** — Add `removeHolding()` server action |
| `components/AvatarCard.tsx` | **EDIT** — Unstake button on hover |
| `components/AvatarGrid.tsx` | **EDIT** — Wire up `UnstakeClick` handler |
| `scripts/update_user_staking_snapshot.ts` | **EDIT** — Skip unstaked tokens |
| `scripts/calculate_rewards.ts` | **EDIT** — Use `unstakedAt` for partial-month calc |

---

## UX Flow

1. User sees green ✓ on staked NFT card.
2. User hovers → green ✓ transforms/shows an unstake action (e.g., red ✕ or "Unstake" label).
3. User clicks → server action sets `unstaked_at` on the holding row.
4. Card updates: green ✓ disappears, "S" (stake) button returns.
5. At month end, reward script calculates partial reward based on actual days held.
6. User can re-stake the same NFT — creates a fresh holding row.
