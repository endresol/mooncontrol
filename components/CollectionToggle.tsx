"use client";

import React from "react";

type Collection = "genesis" | "mutant";

interface CollectionToggleProps {
  activeCollection: Collection;
  onChange: (collection: Collection) => void;
}

const CollectionToggle: React.FC<CollectionToggleProps> = ({
  activeCollection,
  onChange,
}) => {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1">
      <button
        onClick={() => onChange("genesis")}
        className={`rounded-full px-5 py-2 font-display font-semibold text-[13px] tracking-[0.03em] uppercase transition-colors ${
          activeCollection === "genesis"
            ? "bg-[oklch(0.7_0.13_200/0.14)] text-[oklch(0.9_0.05_200)]"
            : "text-[oklch(0.75_0.01_260)] hover:bg-white/[0.08] hover:text-foreground"
        }`}
      >
        Genesis
      </button>
      <button
        onClick={() => onChange("mutant")}
        className={`rounded-full px-5 py-2 font-display font-semibold text-[13px] tracking-[0.03em] uppercase transition-colors ${
          activeCollection === "mutant"
            ? "bg-[oklch(0.7_0.13_200/0.14)] text-[oklch(0.9_0.05_200)]"
            : "text-[oklch(0.75_0.01_260)] hover:bg-white/[0.08] hover:text-foreground"
        }`}
      >
        Mutant
      </button>
    </div>
  );
};

export default CollectionToggle;
