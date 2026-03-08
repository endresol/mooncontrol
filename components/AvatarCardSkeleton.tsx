import React from "react";

const AvatarCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white shadow-lg overflow-hidden m-4 border-white border-8 rounded-2xl max-w-72 animate-pulse">
      <div className="w-full aspect-square bg-gray-200 rounded-xl" />
      <div className="p-2">
        <div className="h-5 bg-gray-200 rounded w-3/4" />
      </div>
    </div>
  );
};

export default AvatarCardSkeleton;
