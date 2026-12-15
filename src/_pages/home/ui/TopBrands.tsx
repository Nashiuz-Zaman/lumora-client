"use client";

import dynamic from "next/dynamic";
import { useMediaQuery, BREAKPOINTS } from "@/shared/lib";
import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import { SectionTagline } from "@/shared/ui/SectionTagline";

import { topBrandLogos } from "../model/homePageConfig";

// Dynamic imports
const BrandsFlex = dynamic(
  () => import("./BrandsFlex").then((mod) => mod.BrandsFlex),
  {
    ssr: true,
  }
);
const BrandsMarquee = dynamic(
  () => import("./BrandsMarquee").then((mod) => mod.BrandsMarquee),
  {
    ssr: false,
  }
);

export const TopBrands = () => {
  const isMdUp = useMediaQuery(BREAKPOINTS.min.md!);

  return (
    <section className="my-10">
      <InnerContainer className="mb-8 md:mb-12 lg:mb-16 text-center">
        <SectionHeading className="mb-4">Top Brands</SectionHeading>

        <SectionTagline>
          We sell products from over <span className="font-semibold">100+</span>
          brands
        </SectionTagline>
      </InnerContainer>

      {isMdUp ? (
        <InnerContainer>
          <BrandsFlex logos={[...topBrandLogos]} />
        </InnerContainer>
      ) : (
        <BrandsMarquee logos={[...topBrandLogos]} />
      )}
    </section>
  );
};
