"use client";

import { GridCard, IGridCardImage } from "@/shared/ui/GridCard";
import { LinkBtnTrans } from "@/shared/ui/buttons/LinkBtnTrans";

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
      <LinkBtnTrans href={linkUrl} className="link-classes transition-all">
        {linkText}
      </LinkBtnTrans>
    </div>
  );
};
