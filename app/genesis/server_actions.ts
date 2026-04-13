"use server";

import { createPublicClient, getContract, http, Address } from "viem";
import { mainnet } from "viem/chains";
import { mutantABI } from "@/abis/mutant";
import { db } from "@/db";
import { stakingHoldings } from "@/db/schema/stakingHoldings";
import { eq, and, sql, isNull } from "drizzle-orm";
import { holdingMonth } from "@/lib/utils";

const mutantAddress = process.env.NEXT_PUBLIC_MUTANT_CONTRACT as Address;

type MutantNFT = {
  id: number;
  address: string;
  isStaked: boolean;
  stakedAt: Date | null;
  contract: string;
};

export async function getMutantNFTs(wallet: string): Promise<MutantNFT[]> {
  const client = createPublicClient({
    chain: mainnet,
    transport: http(process.env.NEXT_PUBLIC_NETWORK_RPC),
  });

  const contract = getContract({
    address: mutantAddress,
    abi: mutantABI,
    client: client,
  });

  const balance = await contract.read.balanceOf([wallet as Address]);
  const tokenIds: number[] = [];

  for (let i = 0; i < Number(balance); i++) {
    const tokenId = await contract.read.tokenOfOwnerByIndex([
      wallet as Address,
      BigInt(i),
    ]);
    tokenIds.push(Number(tokenId));
  }

  if (tokenIds.length === 0) {
    return [];
  }

  const stakingData = await db
    .select({
      tokenId: stakingHoldings.tokenId,
      stakedAt: sql<Date>`MIN(${stakingHoldings.snapshotDate})`,
    })
    .from(stakingHoldings)
    .where(
      and(
        eq(stakingHoldings.address, wallet),
        eq(stakingHoldings.contract, mutantAddress),
        eq(stakingHoldings.holdingMonth, holdingMonth(new Date())),
        isNull(stakingHoldings.unstakedAt)
      )
    )
    .groupBy(stakingHoldings.tokenId);

  const stakingMap = new Map(
    stakingData.map((row) => [row.tokenId, row.stakedAt])
  );

  return tokenIds.map((id) => ({
    id,
    address: wallet,
    isStaked: stakingMap.has(id.toString()),
    stakedAt: stakingMap.get(id.toString()) ?? null,
    contract: mutantAddress,
  }));
}
