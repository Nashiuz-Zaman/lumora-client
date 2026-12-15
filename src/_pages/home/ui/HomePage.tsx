import { Suspense } from "react";
import { IntroBanner } from "./IntroBanner";
import { ProductCollectionSkeleton } from "@/shared/ui/skeletons/ProductCollectionSkeleton";
import { ProductCategories } from "./ProductCategories";
import { ProductsFromCollection } from "./ProductsFromCollection";
import { homeProductCollections } from "../model/homePageConfig";

export const HomePage = () => {
  return (
    <>
      <IntroBanner />

      <Suspense>
        <ProductCategories />
      </Suspense>

      <div className="space-y-8 my-28!">
        {homeProductCollections.map((collection) => (
          <Suspense
            key={collection.collectionSlug}
            fallback={<ProductCollectionSkeleton />}
          >
            <ProductsFromCollection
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
    </>
  );
};
