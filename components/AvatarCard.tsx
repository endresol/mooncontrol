import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle, XCircle } from "lucide-react";

type Collection = "genesis" | "3d" | "mutant";

interface AvatarCardProps {
  apeId: string;
  onClick: () => void;
  is3d?: boolean;
  collection?: Collection;
  isStaked: boolean;
  stakedAt: Date | null;
  StakeClick: () => void;
  UnstakeClick?: () => void;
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
  UnstakeClick,
}) => {
  const collection: Collection = collectionProp ?? (is3d ? "3d" : "genesis");
  const filepath = collectionPaths[collection];
  const label = collectionLabels[collection];

  return (
    <div
      className="relative bg-white shadow-lg overflow-hidden m-4 border-white border-8 rounded-2xl cursor-pointer transition-all duration-300 hover:scale-105 max-w-72"
      onClick={onClick}
    >
      <div className="absolute top-2 right-2 z-5">
        {isStaked ? (
          <div className="group relative">
            <CheckCircle className="w-6 h-6 text-green-500 group-hover:hidden" />
            <button
              className="hidden group-hover:flex w-6 h-6 items-center justify-center"
              onClick={(e) => {
                e.stopPropagation();
                UnstakeClick?.();
              }}
            >
              <XCircle className="w-6 h-6 text-red-500 hover:text-red-700" />
            </button>
            <span className="absolute right-8 top-0.5 hidden group-hover:block bg-black text-white text-xs p-1 rounded whitespace-nowrap">
              Unstake
            </span>
          </div>
        ) : (
          <button
            className="w-6 h-6 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-sm font-medium text-gray-900 hover:text-gray-400"
            onClick={(e) => {
              e.stopPropagation();
              StakeClick();
            }}
          >
            S
          </button>
        )}
      </div>
      <Image
        className="object-cover w-full aspect-square rounded-xl"
        src={`${filepath}/${apeId}.png`}
        alt={`Moon Ape Lab ${label} Avatar`}
        width={400}
        height={400}
      />
      <div className="p-2">
        <h2 className="text-l font-semibold text-left text-bison-500">
          {`${label} #${apeId}`}
        </h2>
      </div>
    </div>
  );
};

export default AvatarCard;
