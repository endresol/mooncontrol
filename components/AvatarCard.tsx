import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";

type Collection = "genesis" | "3d" | "mutant";

interface AvatarCardProps {
  apeId: string;
  onClick: () => void;
  is3d?: boolean;
  collection?: Collection;
  isStaked: boolean;
  stakedAt: Date | null;
  StakeClick: () => void;
}

const collectionLabels: Record<Collection, string> = {
  genesis: "Genesis",
  "3d": "3D Avatar",
  mutant: "Mutant",
};

const collectionPaths: Record<Collection, string> = {
  genesis: "https://storage.moonapelab.io/static/moonapes/images",
  "3d": "https://storage.moonapelab.io/static/moonapes3d/images",
  mutant: "https://storage.moonapelab.io/mutants_images/thumbs",
};

const AvatarCard: React.FC<AvatarCardProps> = ({
  apeId,
  onClick,
  is3d,
  collection: collectionProp,
  isStaked,
  stakedAt,
  StakeClick,
}) => {
  const collection: Collection = collectionProp ?? (is3d ? "3d" : "genesis");
  const filepath = collectionPaths[collection];
  const label = collectionLabels[collection];

  return (
    <div
      className="bg-card/70 border border-border/[0.07] rounded-2xl overflow-hidden cursor-pointer transition-transform duration-200 hover:-translate-y-1"
      onClick={onClick}
    >
      <div className="relative aspect-square bg-[oklch(0.21_0.02_260)]">
        <Image
          className="object-cover w-full h-full"
          src={`${filepath}/${apeId}.png`}
          alt={`Moon Ape Lab ${label} Avatar`}
          width={400}
          height={400}
        />
        <div className="absolute top-2.5 right-2.5 z-10">
          {isStaked ? (
            <div className="group relative w-[22px] h-[22px] rounded-full flex items-center justify-center border-[1.5px] border-[oklch(0.7_0.13_200)] bg-[oklch(0.7_0.13_200)]">
              <Check className="w-3.5 h-3.5 text-[oklch(0.12_0.01_260)]" strokeWidth={3} />
              <span className="absolute right-7 top-0.5 hidden group-hover:block bg-black text-white text-xs p-1 rounded whitespace-nowrap">
                Staked: {stakedAt?.toString().slice(0, 10)}
              </span>
            </div>
          ) : (
            <button
              className="w-[22px] h-[22px] rounded-full border border-white/30 bg-black/30 hover:bg-white/10 flex items-center justify-center text-[11px] font-semibold text-white transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                StakeClick();
              }}
            >
              S
            </button>
          )}
        </div>
      </div>
      <div className="p-3.5">
        <div className="font-display font-semibold text-sm text-foreground">
          {label}
        </div>
        <div className="text-[oklch(0.6_0.01_260)] text-xs mt-0.5">
          #{apeId}
        </div>
      </div>
    </div>
  );
};

export default AvatarCard;
