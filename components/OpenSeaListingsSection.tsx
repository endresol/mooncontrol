import Image from "next/image";
import type { OpenSeaListing } from "@/lib/opensea";

interface OpenSeaListingsSectionProps {
  titlePrefix: string;
  titleAccent: string;
  collectionUrl: string;
  imageBase: string;
  namePrefix: string;
  listings: OpenSeaListing[];
}

export default function OpenSeaListingsSection({
  titlePrefix,
  titleAccent,
  collectionUrl,
  imageBase,
  namePrefix,
  listings,
}: OpenSeaListingsSectionProps) {
  if (listings.length === 0) return null;

  return (
    <div className="mt-16">
      <div className="flex items-center justify-between mb-5">
        <div className="font-display font-bold text-xl text-foreground uppercase">
          {titlePrefix} <span className="text-brand">{titleAccent}</span>
        </div>
        <a
          href={collectionUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[oklch(0.7_0.13_200)] hover:text-foreground text-sm font-display font-semibold transition-colors"
        >
          View all →
        </a>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-5">
        {listings.map((listing) => (
          <a
            key={listing.tokenId}
            href={`https://opensea.io/assets/ethereum/${listing.contract}/${listing.tokenId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-card/70 border border-border/[0.07] rounded-2xl overflow-hidden hover:-translate-y-1 transition-transform"
          >
            <div className="relative aspect-square bg-[oklch(0.21_0.02_260)]">
              <Image
                src={`${imageBase}/${listing.tokenId}.png`}
                alt={`${namePrefix} #${listing.tokenId}`}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-3.5">
              <div className="font-display font-semibold text-sm text-foreground">
                {namePrefix} #{listing.tokenId}
              </div>
              <div className="text-[oklch(0.7_0.13_200)] text-xs mt-0.5 font-medium">
                {listing.priceEth} ETH
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
