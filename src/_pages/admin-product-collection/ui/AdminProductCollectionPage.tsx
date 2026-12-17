"use client";
import { ButtonBtnTrans } from "@/shared/ui/buttons/ButtonBtnTrans";
import { Pagination } from "@/shared/ui/Pagination";
import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import { AdminProductCard } from "@/features/manage-products";
import { useSelectable } from "@/shared/lib";
import {
  RemoveSelectedProductsButton,
  useCollectionProductsQueries,
} from "@/features/manage-product-collections";
import { LoadingSpinner } from "@/shared/ui/LoadingSpinner";
import { NoData } from "@/shared/ui/NoData";
import startCase from "lodash/startCase";

interface IAdminProductCollectionPageProps {
  productCollectionSlug: string;
}

export const AdminProductCollectionPage = ({
  productCollectionSlug,
}: IAdminProductCollectionPageProps) => {
  const { queryMeta, changePage, collectionProducts, isFetching, refetch } =
    useCollectionProductsQueries(productCollectionSlug);

  const productsWithoutSerial = collectionProducts?.map(
    (product) => product?.product,
  );
  const {
    selected,
    toggleSelectOne,
    toggleSelectAll,
    checkIfSelected,
    isAllSelected,
  } = useSelectable(productsWithoutSerial, "_id");
  return (
    <div className="grow flex flex-col">
      <h2 className="font-medium xl:text-xl border-b border-zinc-200 px-5 py-3 bg-white text-xl text-center sm:text-left">
        {`${startCase(productCollectionSlug)} Collection`}
      </h2>

      <div className="flex flex-col grow bg-white relative">
        {isFetching && <LoadingSpinner centered={true} />}

        <InnerContainer className="mt-4 mb-10 grow">
          <div className="flex justify-center gap-4 mb-4 sm:justify-end">
            <ButtonBtnTrans
              disabled={collectionProducts.length === 0}
              onClick={() => toggleSelectAll()}
              className="font-inherit text-lg"
            >
              {isAllSelected ? "Deselect All" : "Select All"}
            </ButtonBtnTrans>

            <RemoveSelectedProductsButton
              collectionSlug={productCollectionSlug}
              productIds={selected as string[]}
              onRemoved={() => {
                void refetch?.();
              }}
            />
          </div>

          {collectionProducts?.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 2md:grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-6 gap-4">
              {collectionProducts.map((product) => (
                <AdminProductCard
                  key={product.serial}
                  product={product.product}
                  toggleSelectOne={toggleSelectOne}
                  isSelected={checkIfSelected(product.product)}
                />
              ))}
            </div>
          ) : (
            !isFetching && <NoData centered text="No products" />
          )}

          {!!collectionProducts?.length && (
            <Pagination
              className="mt-auto pt-10"
              totalPages={queryMeta?.totalPages}
              currentPage={queryMeta?.page}
              setCurrentPage={changePage}
            />
          )}
        </InnerContainer>
      </div>
    </div>
  );
};
