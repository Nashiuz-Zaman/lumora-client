"use client";

import { GridCard, IGridCardImage } from "@/shared/ui/GridCard";
import { LinkBtn } from "@/shared/ui/buttons/LinkBtn";

export interface IMegaMenuCategoryCard {
  heading: string;
  linkText: string;
  linkUrl: string;
  images: IGridCardImage[];
  className?: string;
};

export const MegaMenuCategoryCard = ({
  heading,
  linkText,
  linkUrl,
  images,
  className = "",
}: IMegaMenuCategoryCard) => {
  return (
    <div className={`bg-white p-5 pb-4 shadow-xs ${className}`}>
      {/* Top Heading */}
      <h3 className="text-base sm:text-lg font-semibold mb-3">{heading}</h3>

      {/* Image Grid */}
      <GridCard images={images} className="mb-8" />

      {/* Bottom Link */}
      <LinkBtn noPadding={true} href={linkUrl} className="link-classes transition-all">
        {linkText}
      </LinkBtn>
    </div>
  );
};
