import { db } from "../db";
import { stakingUsers, stakingHoldings } from "../db/schema";
import { snapshotWallet } from "../lib/staking";
import { holdingMonth } from "../lib/utils";
import { eq, and, isNotNull } from "drizzle-orm";

async function updateStakingSnapshot() {
  // Get unique addresses from stakingUsers table
  const uniqueAddresses = await db
    .select({ address: stakingUsers.address })
    .from(stakingUsers)
    .groupBy(stakingUsers.address);

  console.log(`Found ${uniqueAddresses.length} unique staking addresses`);

  // Get tokens that were unstaked in the previous month
  const prevMonth = holdingMonth(new Date());
  const unstakedTokens = await db
    .select({
      address: stakingHoldings.address,
      contract: stakingHoldings.contract,
      tokenId: stakingHoldings.tokenId,
    })
    .from(stakingHoldings)
    .where(
      and(
        eq(stakingHoldings.holdingMonth, prevMonth),
        isNotNull(stakingHoldings.unstakedAt)
      )
    );

  const unstakedSet = new Set(
    unstakedTokens.map((t) => `${t.address}:${t.contract}:${t.tokenId}`)
  );

  // Process each address
  for (const { address } of uniqueAddresses) {
    try {
      const makeSnapshot = await snapshotWallet(address);

      // Filter out tokens that were unstaked in the previous month
      const activeSnapshot = makeSnapshot.filter(
        (s) => !unstakedSet.has(`${address}:${s.contract}:${s.tokenId}`)
      );

      if (activeSnapshot.length > 0) {
        await db.insert(stakingHoldings).values(
          activeSnapshot.map((snapshot) => ({
            ...snapshot,
            tokenId: snapshot.tokenId.toString(),
          }))
        );
      }
      console.log(`Processing address: ${address} (${activeSnapshot.length} active tokens)`);
    } catch (error) {
      console.error(`Error processing address ${address}:`, error);
    }
  }
}

// Execute the script
updateStakingSnapshot()
  .then(() => {
    console.log("Staking snapshot update completed");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Script failed:", error);
    process.exit(1);
  });
