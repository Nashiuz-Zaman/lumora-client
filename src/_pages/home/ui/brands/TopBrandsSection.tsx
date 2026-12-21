"use client";

import dynamic from "next/dynamic";
import { useMediaQuery, BREAKPOINTS } from "@/shared/lib";
import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import { SectionHeading } from "@/shared/ui/SectionHeading";
import { SectionTagline } from "@/shared/ui/SectionTagline";

import { topBrandLogos } from "../../model/top-brand-logos";

const TopBrandsGrid = dynamic(
  () => import("./TopBrandsGrid").then((mod) => mod.TopBrandsGrid),
  {
    ssr: true,
  }
);
const TopBrandsMarquee = dynamic(
  () => import("./TopBrandsMarquee").then((mod) => mod.TopBrandsMarquee),
  {
    ssr: false,
  }
);

export const TopBrandsSection = () => {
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
          <TopBrandsGrid logos={[...topBrandLogos]} />
        </InnerContainer>
      ) : (
        <TopBrandsMarquee logos={[...topBrandLogos]} />
      )}
    </section>
  );
};
