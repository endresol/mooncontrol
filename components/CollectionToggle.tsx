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
    <div className="inline-flex rounded-full bg-white shadow-lg p-1">
      <button
        onClick={() => onChange("genesis")}
        className={`px-6 py-2 rounded-full text-sm font-bold uppercase transition-colors duration-200 ${
          activeCollection === "genesis"
            ? "bg-bison-300 text-white"
            : "text-bison-300 hover:text-bison-600"
        }`}
      >
        Genesis
      </button>
      <button
        onClick={() => onChange("mutant")}
        className={`px-6 py-2 rounded-full text-sm font-bold uppercase transition-colors duration-200 ${
          activeCollection === "mutant"
            ? "bg-bison-300 text-white"
            : "text-bison-300 hover:text-bison-600"
        }`}
      >
        Mutant
      </button>
    </div>
  );
};

export default CollectionToggle;
