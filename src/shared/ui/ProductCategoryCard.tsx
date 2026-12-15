"use client";

import { GridCard, IGridCardImage } from "@/shared/ui/GridCard";
import { LinkBtn } from "@/shared/ui/buttons/LinkBtn";
import { SlideInOutWrapperX } from "@/shared/ui/SlideInOutWrapperX";
import { HTMLAttributes } from "react";
import { CaretRightIcon } from "@/shared/ui/icons/CaretRightIcon";

export interface ICategoryCardProps extends HTMLAttributes<HTMLDivElement> {
  heading: string;
  linkText: string;
  linkUrl: string;
  images: IGridCardImage[];
  className?: string;
}

const slideInOutPanelGradient = "bg-white/30 backdrop-blur-[3px]";
const btnClasses = "secondary-classes !rounded-full";

export const ProductCategoryCard = ({
  heading,
  linkText,
  linkUrl,
  images,
  className = "",
  ...props
}: ICategoryCardProps) => {
  const id = props.id;

  return (
    <div
      id={id}
      className={`bg-white p-5 shadow-xs relative ${className}`}
      {...props}
    >
      {/* Top Heading */}
      <h2 className="text-base sm:text-lg font-semibold mb-3">{heading}</h2>

      {/* Image Grid */}
      <GridCard images={images} />

      <SlideInOutWrapperX
        className={`y-center left-0 right-0 ${slideInOutPanelGradient}`}
        parent={`#${id}`}
      >
        <div className="py-10 flex items-center justify-center">
          <LinkBtn href={linkUrl} className={btnClasses}>
            {linkText} <CaretRightIcon />
          </LinkBtn>
        </div>
      </SlideInOutWrapperX>
    </div>
  );
};
