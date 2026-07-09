import React from "react";
import Image from "next/image";
import { FiDownload } from "react-icons/fi";
import type { ResourceInfo } from "@/lib/resources";

interface ResourceCardProps {
  resource: ResourceInfo;
  isLoggedIn: boolean;
  isHolder: boolean;
  onImageClick: (index: number) => void;
}

const ResourceCard: React.FC<ResourceCardProps> = ({
  resource,
  isLoggedIn,
  isHolder,
  onImageClick,
}) => {
  const canDownload = isLoggedIn && isHolder;
  const openSeaUrl = "https://opensea.io/collection/moon-ape-lab-3d";

  return (
    <div className="bg-card/70 border border-border/[0.07] rounded-2xl overflow-hidden h-full flex flex-col">
      <div
        className="cursor-pointer"
        onClick={() => onImageClick(0)}
      >
        <Image
          className="object-cover w-full aspect-video"
          src={resource.mainImage}
          alt={resource.title}
          width={600}
          height={340}
        />
      </div>

      <div className="flex gap-2 mt-2 px-2">
        {resource.galleryImages.map((img, i) => (
          <div
            key={i}
            className="flex-1 cursor-pointer rounded-lg overflow-hidden hover:opacity-80 transition-opacity"
            onClick={() => onImageClick(i + 1)}
          >
            <Image
              className="object-cover w-full aspect-square rounded-lg"
              src={img}
              alt={`${resource.title} preview ${i + 1}`}
              width={150}
              height={150}
            />
          </div>
        ))}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h2 className="font-display text-xl font-semibold text-foreground uppercase">
          {resource.title}
        </h2>

        {canDownload ? (
          <a
            href={`/api/download/resource/${resource.slug}`}
            className="mt-auto pt-4 inline-flex items-center gap-2 px-5 py-2.5 font-display font-bold text-[13px] tracking-[0.03em] uppercase text-[oklch(0.12_0.01_260)] bg-brand self-start"
          >
            <FiDownload />
            Download
          </a>
        ) : (
          <a
            href={openSeaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto pt-4 inline-flex items-center gap-2 px-5 py-2.5 font-display font-bold text-[13px] tracking-[0.03em] uppercase text-[oklch(0.12_0.01_260)] bg-brand self-start"
          >
            Get your 3D Avatar
          </a>
        )}
      </div>
    </div>
  );
};

export default ResourceCard;
