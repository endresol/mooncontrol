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
    <div className="w-full page-bg bg-avatar">
      <div className="container mx-auto flex justify-center pt-4 pb-2">
        <CollectionToggle
          activeCollection={activeCollection}
          onChange={handleToggle}
        />
      </div>
      {isLoading ? (
        <div className="container mx-auto grid xl:grid-cols-5 lg:grid-cols-4 md:grid-cols-3 gap-2 grid-cols-2">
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
        <div className="container mx-auto text-center py-8">
          {activeCollection === "genesis"
            ? "You do not own any genesis NFTs yet."
            : "You do not own any mutant NFTs yet."}
        </div>
      )}
    </div>
  );
};

export default GenesisPageContent;
