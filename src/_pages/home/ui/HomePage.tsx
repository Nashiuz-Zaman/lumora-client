import { Suspense } from "react";
import { HeroBanner } from "./hero/HeroBanner";
import { HomeCategorySection } from "./categories/HomeCategorySection";
import { HomeCollectionsSection } from "./collections/HomeCollectionsSection";
import { TopBrandsSection } from "./brands/TopBrandsSection";

export const HomePage = () => {
  return (
    <>
      <HeroBanner />

      <Suspense>
        <HomeCategorySection />
      </Suspense>

      <HomeCollectionsSection />

      <TopBrandsSection />
    </>
  );
};
