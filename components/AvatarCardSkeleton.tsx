import React from "react";

const AvatarCardSkeleton: React.FC = () => {
  return (
    <div className="bg-card/70 border border-border/[0.07] rounded-2xl overflow-hidden animate-pulse">
      <div className="w-full aspect-square bg-white/5" />
      <div className="p-3.5">
        <div className="h-4 bg-white/5 rounded w-3/4" />
      </div>
    </div>
  );
};

export default AvatarCardSkeleton;
