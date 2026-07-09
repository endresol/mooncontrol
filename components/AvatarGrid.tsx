"use client";

import React, { useState } from "react";

import AvatarCard from "./AvatarCard";
import AvatarModal from "./AvatarModal";
import { addHolding } from "@/app/staking/server_actions";

type avatar = {
  id: number;
  address: string;
  isStaked: boolean;
  stakedAt: Date | null;
  contract: string;
};

type Collection = "genesis" | "3d" | "mutant";

interface AvatarCardProps {
  avatars: avatar[];
  is3d?: boolean;
  collection?: Collection;
  name: string;
}

const AvatarGrid: React.FC<AvatarCardProps> = ({ avatars, is3d, collection, name }) => {
  const itemsPerPage = 10; // Number of items per page

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedNFT, setSelectedNFT] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [phase, setPhase] = useState<"idle" | "out" | "in">("idle");
  const [direction, setDirection] = useState<"next" | "prev">("next");

  // Calculate the start and end indices of items for the current page
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  // Get the current page's items
  const currentItems = avatars.slice(startIndex, endIndex);

  // Calculate the total number of pages
  const totalPages = Math.ceil(avatars.length / itemsPerPage);

  const handlePageChange = (dir: "next" | "prev") => {
    if (phase !== "idle") return; // Prevent triggering animation mid-transition
    const canGo = dir === "next" ? currentPage < totalPages : currentPage > 1;
    if (!canGo) return;

    setDirection(dir);
    setPhase("out"); // fade + slide the current page out

    setTimeout(() => {
      setCurrentPage((prev) => (dir === "next" ? prev + 1 : prev - 1));
      setPhase("in"); // new items mounted, still hidden/offset
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setPhase("idle")); // fade + slide in
      });
    }, 200);
  };

  const gridTransitionClass =
    phase === "idle"
      ? "opacity-100 translate-x-0"
      : phase === "out"
        ? direction === "next"
          ? "opacity-0 -translate-x-4"
          : "opacity-0 translate-x-4"
        : direction === "next"
          ? "opacity-0 translate-x-4"
          : "opacity-0 -translate-x-4";

  const openModal = (tokenid: number) => {
    if (is3d) {
      setSelectedNFT(tokenid);
      setIsModalOpen(true);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const StakeClick = async (
    tokenId: number,
    address: string,
    contract: string
  ) => {
    console.log("StakeClick", tokenId, address);

    try {
      await addHolding(tokenId, address, contract);
      // Optionally refresh the avatars list or update UI
    } catch (error) {
      console.error("Error staking token:", error);
      // Handle error (e.g., show error message to user)
    }
  };

  return (
    <div className="max-w-[1240px] mx-auto px-8">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <div className="font-display font-bold text-[28px] tracking-[-0.01em] text-foreground uppercase">
            {name}
          </div>
          <div className="text-[oklch(0.62_0.01_260)] text-sm mt-1">
            Total {avatars.length} NFTs
          </div>
        </div>
        <div className="flex gap-2.5">
          <button
            disabled={currentPage === 1 || phase !== "idle"}
            onClick={() => handlePageChange("prev")}
            className={`w-10 h-10 flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[oklch(0.8_0.01_260)] hover:bg-white/[0.08] hover:text-foreground transition-colors ${
              currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            ←
          </button>
          <button
            disabled={currentPage === totalPages || phase !== "idle"}
            onClick={() => handlePageChange("next")}
            className={`w-10 h-10 flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[oklch(0.8_0.01_260)] hover:bg-white/[0.08] hover:text-foreground transition-colors ${
              currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            →
          </button>
        </div>
      </div>
      <div
        className={`grid gap-5 grid-cols-[repeat(auto-fill,minmax(200px,1fr))] transition-all duration-200 ease-out ${gridTransitionClass}`}
      >
        {currentItems.map((avatar) => (
            <AvatarCard
              key={avatar.id.toString()}
              apeId={avatar.id.toString()}
              onClick={() => openModal(avatar.id)}
              is3d={is3d}
              collection={collection}
              isStaked={avatar.isStaked}
              stakedAt={avatar.stakedAt}
              StakeClick={() =>
                StakeClick(avatar.id, avatar.address, avatar.contract)
              }
            />
        ))}

      </div>
      {isModalOpen && selectedNFT > 0 && (
        <AvatarModal
          isOpen={isModalOpen}
          onRequestClose={closeModal}
          avatarId={selectedNFT}
        />
      )}
    </div>
  );
};

export default AvatarGrid;
