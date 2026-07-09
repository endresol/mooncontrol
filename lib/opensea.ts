export type OpenSeaListing = {
  tokenId: string;
  contract: string;
  priceEth: string;
};

function formatWei(value: string, decimals: number): string {
  const wei = BigInt(value);
  const divisor = BigInt(10) ** BigInt(decimals);
  const whole = wei / divisor;
  const remainder = wei % divisor;
  const fraction = remainder
    .toString()
    .padStart(decimals, "0")
    .slice(0, 2);
  return `${whole}.${fraction}`;
}

export async function getBestListings(
  collectionSlug: string,
  limit = 4
): Promise<OpenSeaListing[]> {
  const apiKey = process.env.OPENSEA_API_KEY;
  if (!apiKey) return [];

  // The "best listings" endpoint returns individual orders, not one per
  // NFT — the same token can have several active listings (different
  // marketplaces/prices). Over-fetch and dedupe by tokenId below so a
  // single NFT doesn't show up as multiple cards.
  const rawLimit = Math.min(limit * 4, 100);

  try {
    const res = await fetch(
      `https://api.opensea.io/api/v2/listings/collection/${collectionSlug}/best?limit=${rawLimit}`,
      {
        headers: {
          "x-api-key": apiKey,
          accept: "application/json",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      console.error(
        `OpenSea listings request failed for ${collectionSlug}:`,
        res.status
      );
      return [];
    }

    const data = await res.json();
    const listings = data.listings ?? [];

    const parsed: OpenSeaListing[] = listings
      .map((listing: any) => {
        const offer = listing.protocol_data?.parameters?.offer?.[0];
        const tokenId = offer?.identifierOrCriteria ?? "";
        const contract = offer?.token ?? "";
        const value = listing.price?.current?.value;
        const decimals = listing.price?.current?.decimals ?? 18;
        const priceEth = value ? formatWei(value, decimals) : "—";
        return { tokenId, contract, priceEth };
      })
      .filter((l: OpenSeaListing) => l.tokenId);

    const seen = new Set<string>();
    const deduped: OpenSeaListing[] = [];
    for (const listing of parsed) {
      if (seen.has(listing.tokenId)) continue;
      seen.add(listing.tokenId);
      deduped.push(listing);
      if (deduped.length >= limit) break;
    }

    return deduped;
  } catch (error) {
    console.error("Failed to fetch OpenSea listings:", error);
    return [];
  }
}
