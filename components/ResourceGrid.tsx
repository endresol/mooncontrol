"use client";

import React, { useState } from "react";
import Image from "next/image";
import Modal from "@/components/Modal";
import ResourceCard from "@/components/ResourceCard";
import type { ResourceInfo } from "@/lib/resources";

interface ResourceGridProps {
  resources: ResourceInfo[];
  isLoggedIn: boolean;
  isHolder: boolean;
}

interface Lightbox {
  resource: ResourceInfo;
  index: number;
}

const arrowButtonClass =
  "absolute top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[oklch(0.8_0.01_260)] hover:bg-white/[0.08] hover:text-foreground transition-colors";

const ResourceGrid: React.FC<ResourceGridProps> = ({
  resources,
  isLoggedIn,
  isHolder,
}) => {
  const [lightbox, setLightbox] = useState<Lightbox | null>(null);

  if (resources.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        No resources available yet.
      </div>
    );
  }

  const images = lightbox
    ? [lightbox.resource.mainImage, ...lightbox.resource.galleryImages]
    : [];

  const goToOffset = (offset: number) => {
    setLightbox((prev) => {
      if (!prev) return prev;
      const total = prev.resource.galleryImages.length + 1;
      return { ...prev, index: (prev.index + offset + total) % total };
    });
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {resources.map((resource) => (
          <ResourceCard
            key={resource.slug}
            resource={resource}
            isLoggedIn={isLoggedIn}
            isHolder={isHolder}
            onImageClick={(index) => setLightbox({ resource, index })}
          />
        ))}
      </div>

      <Modal open={lightbox !== null} onClose={() => setLightbox(null)}>
        {lightbox && (
          <div className="relative flex items-center justify-center">
            {images.length > 1 && (
              <button
                onClick={() => goToOffset(-1)}
                className={`${arrowButtonClass} left-2`}
                aria-label="Previous image"
              >
                ←
              </button>
            )}
            <Image
              src={images[lightbox.index]}
              alt={`${lightbox.resource.title} preview ${lightbox.index + 1}`}
              width={900}
              height={600}
              className="rounded-xl object-contain max-h-[80vh]"
            />
            {images.length > 1 && (
              <button
                onClick={() => goToOffset(1)}
                className={`${arrowButtonClass} right-2`}
                aria-label="Next image"
              >
                →
              </button>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ResourceGrid;
