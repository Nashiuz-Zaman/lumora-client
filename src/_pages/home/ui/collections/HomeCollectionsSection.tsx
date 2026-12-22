import { Suspense } from "react";
import { ProductCollectionSkeleton } from "@/shared/ui/skeletons/ProductCollectionSkeleton";
import { homeProductCollections } from "../../model/home-product-collections";
import { HomeCollectionSection } from "./HomeCollectionSection";

export const HomeCollectionsSection = () => {
  return (
    <div className="space-y-8 my-28!">
      {homeProductCollections.map((collection) => (
        <Suspense
          key={collection.collectionSlug}
          fallback={<ProductCollectionSkeleton />}
        >
          <HomeCollectionSection
            id={collection.id}
            collectionSlug={collection.collectionSlug}
            title={collection.title}
            tagline={collection.tagline}
            parentCategorySlug={collection.parentCategorySlug}
            navigation={{
              nextEl: collection.nextEl,
              prevEl: collection.prevEl,
            }}
          />
        </Suspense>
      ))}
    </div>
  );
};
