"use client";

import React, { useState, useTransition } from "react";
import AvatarGrid from "./AvatarGrid";
import AvatarCardSkeleton from "./AvatarCardSkeleton";
import CollectionToggle from "./CollectionToggle";
import { getMutantNFTs } from "@/app/genesis/server_actions";

type Collection = "genesis" | "mutant";

type Avatar = {
  id: number;
  address: string;
  isStaked: boolean;
  stakedAt: Date | null;
  contract: string;
};

interface GenesisPageContentProps {
  genesisAvatars: Avatar[];
  wallet: string;
}

const GenesisPageContent: React.FC<GenesisPageContentProps> = ({
  genesisAvatars,
  wallet,
}) => {
  const [activeCollection, setActiveCollection] =
    useState<Collection>("genesis");
  const [mutantAvatars, setMutantAvatars] = useState<Avatar[] | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleToggle = (collection: Collection) => {
    setActiveCollection(collection);

    if (collection === "mutant" && mutantAvatars === null) {
      startTransition(async () => {
        const data = await getMutantNFTs(wallet);
        setMutantAvatars(data);
      });
    }
  };

  const isLoading = activeCollection === "mutant" && isPending;
  const avatars =
    activeCollection === "genesis" ? genesisAvatars : mutantAvatars ?? [];
  const hasAvatars = isLoading || avatars.length > 0;

  return (
    <div className="w-full">
      <div className="max-w-[1240px] mx-auto px-8 pt-8 pb-1">
        <CollectionToggle
          activeCollection={activeCollection}
          onChange={handleToggle}
        />
      </div>
      {isLoading ? (
        <div className="max-w-[1240px] mx-auto px-8 grid gap-5 grid-cols-[repeat(auto-fill,minmax(200px,1fr))]">
          {Array.from({ length: 6 }).map((_, i) => (
            <AvatarCardSkeleton key={i} />
          ))}
        </div>
      ) : hasAvatars ? (
        <AvatarGrid
          key={activeCollection}
          avatars={avatars}
          collection={activeCollection === "genesis" ? "genesis" : "mutant"}
          name={
            activeCollection === "genesis"
              ? "Genesis Moon Ape Lab"
              : "Mutant Moon Ape Lab"
          }
        />
      ) : (
        <div className="max-w-[1240px] mx-auto px-8 text-center py-8 text-[oklch(0.62_0.01_260)]">
          {activeCollection === "genesis"
            ? "You do not own any genesis NFTs yet."
            : "You do not own any mutant NFTs yet."}
        </div>
      )}
    </div>
  );
};

export default GenesisPageContent;
