# Plan: Genesis / Mutant Toggle on Genesis Page

## Goal
Add a toggle switch on the genesis page so users can switch between viewing their Genesis NFTs and their Mutant NFTs. Mutant NFTs are fetched live from the blockchain contract (not from a database cache).

---

## Current State

- **Genesis page** (`app/genesis/page.tsx`) is a **server component** that queries the `nfts_apenft` DB table joined with `stakingHoldings` to list genesis NFTs.
- **AvatarGrid** (`components/AvatarGrid.tsx`) is a client component that renders a paginated grid of `AvatarCard` items.
- **AvatarCard** (`components/AvatarCard.tsx`) displays an image from `storage.moonapelab.io/static/moonapes/images/{id}.png` (genesis) or `moonapes3d/images/{id}.png` (3D). It uses the `is3d` prop to pick the URL. Mutant images will need a **new base URL** (TBD — e.g. `storage.moonapelab.io/static/moonbreeding/images/{id}.png`).
- **Mutant contract** already has `balanceOf` + `tokenOfOwnerByIndex` (ERC721Enumerable). The `getMutants()` function in `lib/staking.ts` already implements this pattern with viem.
- No existing toggle/tab/switch component exists in the codebase — only `Button` (shadcn).
- The page currently uses `page-bg bg-avatar` as the background class.

---

## Steps

### Step 1 — Create a reusable toggle/switch component
**File:** `components/CollectionToggle.tsx` (client component)

- Two-button "pill" toggle (Genesis | Mutant) styled to match the existing `Button` variants and the site's bison/white color palette.
- Accepts `activeCollection` and `onChange` props.
- Use existing Tailwind classes (rounded-full, bg-white, text-bison-300/600 etc.) to match the paginator buttons in AvatarGrid.

### Step 2 — Create a server action or API to fetch mutant NFTs
**File:** `app/genesis/server_actions.ts` (new, `"use server"`)

- Export an async function `getMutantNFTs(wallet: string)` that:
  1. Creates a viem `publicClient` (same pattern as `lib/staking.ts` lines 132-141).
  2. Calls `balanceOf(wallet)` on the mutant contract.
  3. Loops `tokenOfOwnerByIndex(wallet, i)` for each index.
  4. Returns an array of `{ id, address, isStaked, stakedAt, contract }` (the `avatar` type).
  5. For staking info, query `stakingHoldings` where `contract = MUTANT_CONTRACT` and `address = wallet` to get staked tokenIds and earliest `snapshotDate`. Merge into the returned array so each mutant has correct `isStaked` and `stakedAt` values.
- **Why a server action?** The mutant contract address is in `NEXT_PUBLIC_MUTANT_CONTRACT` and the RPC URL is needed. Server actions keep the RPC call server-side and can be called from the client on toggle.

### Step 3 — Convert the genesis page to a hybrid layout
**File:** `app/genesis/page.tsx`

- Keep the server component for the initial genesis data fetch (no change to existing query).
- Pass genesis NFTs as props to a **new client wrapper component**.

**File:** `components/GenesisPageContent.tsx` (new client component)

- Receives `genesisAvatars` as a prop (pre-fetched server-side).
- Manages `activeCollection` state (`"genesis"` | `"mutant"`).
- Renders `CollectionToggle` above the grid.
- When `"genesis"` is active → passes `genesisAvatars` to `AvatarGrid`.
- When `"mutant"` is selected:
  - Calls the server action `getMutantNFTs(wallet)` (with loading state).
  - Caches the result in state so subsequent toggles don't re-fetch.
  - Passes mutant avatars to `AvatarGrid`.

### Step 4 — Update AvatarCard to support mutant images
**File:** `components/AvatarCard.tsx`

- Currently uses `is3d` boolean to pick between two image base URLs.
- **Option A (minimal):** Add a `collection` prop (`"genesis" | "3d" | "mutant"`) to determine image URL. Keep backward-compat for existing callers via `is3d` → derive `collection` from it.
- **Option B (simpler):** Pass the `imageBaseUrl` directly as a prop instead of booleans.
- Mutant image URLs use `https://storage.moonapelab.io/mutants_images/thumbs/{tokenId}.png` for grid cards. The `tokenId` from the contract is the filename — not a sequential index.
- Update the alt text to say "Mutant" when applicable.
- Update the label text (`Genesis #X` vs `Mutant #X`).

### Step 5 — Add skeleton loading cards
**File:** `components/AvatarCardSkeleton.tsx` (new)

- Matches `AvatarCard` dimensions: white rounded card with an `aspect-square` placeholder and a text line below.
- Uses Tailwind `animate-pulse` with `bg-gray-200` blocks for the image area and title.
- `GenesisPageContent` renders a grid of ~6 skeleton cards while the mutant server action is in-flight.

### Step 6 — Update AvatarGrid to accept collection type
**File:** `components/AvatarGrid.tsx`

- Pass through a `collection` prop (or the image base URL) to each `AvatarCard`.
- The `name` prop already handles the header text ("Genesis Moon Ape Lab" vs "Mutant Moon Ape Lab").

---

## Mutant Image URLs (confirmed)

- **Full image:** `https://storage.moonapelab.io/mutants_images/images/{tokenId}.png`
- **Thumbnail:** `https://storage.moonapelab.io/mutants_images/thumbs/{tokenId}.png`
- The `tokenId` from the contract is the correct image filename — do NOT use sequential index.
- Use thumbnails in the grid cards, full images in modal if needed.

## Open Questions

1. ~~**Staking info for mutants**~~ — **Yes**, show staking status. Query `stakingHoldings` for mutant contract + wallet. ✅
2. ~~**Loading UX**~~ — **Skeleton cards** while mutant data loads. Show a grid of placeholder cards (same layout as AvatarCard but with pulsing gray boxes for image/text) until the server action returns. ✅

---

## Files Modified (Summary)

| File | Action |
|------|--------|
| `components/CollectionToggle.tsx` | **NEW** — Toggle switch component |
| `app/genesis/server_actions.ts` | **NEW** — Server action to fetch mutants from contract |
| `components/GenesisPageContent.tsx` | **NEW** — Client wrapper with toggle state |
| `app/genesis/page.tsx` | **EDIT** — Delegate rendering to GenesisPageContent |
| `components/AvatarCard.tsx` | **EDIT** — Support mutant image URL + label |
| `components/AvatarCardSkeleton.tsx` | **NEW** — Skeleton placeholder card for loading state |
| `components/AvatarGrid.tsx` | **EDIT** — Pass collection type through to cards |
