import { DashboardCollectionCard } from "@/shared/ui/DashboardCollectionCard";
import { DashboardPageHeading } from "@/shared/ui/DashboardPageHeading";
import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import type { IProductCollectionsByPage } from "@/entities/product-collection";
import { fetchAllProductCollections } from "@/entities/product-collection/index.server";

export const AdminProductsPage = async () => {
  let collectionsByPageGroup: IProductCollectionsByPage[] = [];

  const response = await fetchAllProductCollections();

  if ("isError" in response || !response) {
    collectionsByPageGroup = [];
  } else {
    collectionsByPageGroup = response.data?.collections || [];
  }

  return (
    <InnerContainer className="grow">
      <section className="py-10">
        <DashboardPageHeading className="mb-6" text="Products" />

        <DashboardCollectionCard
          href="/admin/products/all-products"
          className="!w-[24.25%]"
          noDeleteBtn={true}
          title="All Products"
        />

        <div className="space-y-10 mt-10">
          {collectionsByPageGroup.map((group) => (
            <div key={group._id}>
              <h2 className="text-xl font-semibold mb-4 capitalize">
                {group._id}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {group.productCollections.map((collection) => (
                  <DashboardCollectionCard
                    count={collection.productCount}
                    key={collection.slug}
                    href={`/admin/products/product-collection/${collection.slug}`}
                    title={collection.title}
                    noDeleteBtn={true}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </InnerContainer>
  );
};
