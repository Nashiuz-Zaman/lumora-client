"use client";

import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";
import { CaretLeftIcon } from "@/shared/ui/icons/CaretLeftIcon";
import { CaretRightIcon } from "@/shared/ui/icons/CaretRightIcon";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import { SectionTagline } from "@/shared/ui/SectionTagline";
import type { TCustomSwiperProps } from "@/shared/ui/CustomSwiper";
import { useProductSearchParamsManagement } from "@/features/products/product-search";
import type { ICategoryTreeItem } from "@/entities/category";
import type { TProductWithMinimalReviewStats } from "@/entities/product";

export interface IHomeCollectionSectionHeaderProps {
  title: string;
  tagline?: string;
  navigation: TCustomSwiperProps<TProductWithMinimalReviewStats>["navigation"];
  parentCategorySlug?: string;
  categoryTree?: ICategoryTreeItem[];
  className?: string;
}

export const HomeCollectionSectionHeader = ({
  title,
  tagline,
  navigation,
  parentCategorySlug,
  categoryTree,
  className = "",
}: IHomeCollectionSectionHeaderProps) => {
  const { handleCategoryClick } = useProductSearchParamsManagement();

  return (
    <div className={`mb-6 flex items-start text-left ${className}`}>
      <div>
        <SectionHeading>{title}</SectionHeading>
        {tagline && <SectionTagline className="mt-2">{tagline}</SectionTagline>}

        {parentCategorySlug && categoryTree && (
          <ButtonBtn
            noPadding={true}
            onClick={() =>
              handleCategoryClick({
                type: "top",
                topSlug: parentCategorySlug,
                categories: categoryTree,
              })
            }
            className="mt-5 underline text-zinc-400"
          >
            See All
          </ButtonBtn>
        )}
      </div>

      <div className="flex items-center gap-3 ml-auto">
        <ButtonBtn
          className={`${navigation?.prevEl.replace(
            ".",
            "",
          )} w-10 h-10 p-5! relative rounded-full! primary-light-classes!  shadow-md transition-all duration-300 active:scale-60!`}
        >
          <CaretLeftIcon className="xy-center absolute" />
        </ButtonBtn>
        <ButtonBtn
          className={`${navigation?.nextEl.replace(
            ".",
            "",
          )} w-10 h-10 p-5! relative rounded-full! primary-light-classes!  shadow-md transition-all duration-300 active:scale-60!`}
        >
          <CaretRightIcon className="xy-center absolute" />
        </ButtonBtn>
      </div>
    </div>
  );
};
