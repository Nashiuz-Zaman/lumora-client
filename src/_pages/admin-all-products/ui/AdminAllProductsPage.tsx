"use client";

import { useRouter } from "next/navigation";
import { ProductSortOptions } from "@/entities/product";
import ProductsTopParamsForm from "./ProductsTopParamsForm";
import ProductRow from "./ProductRow";
import {
  TabularData,
  TRenderTableRowProps,
  TTableColumn,
} from "@/shared/ui/TabularData";
import { Pagination } from "@/shared/ui/Pagination";
import {
  DeleteSelectedProductsButton,
  useProductsQueries,
} from "@/features/manage-products";
import { useSelectable } from "@/shared/lib";
import { useRefState } from "@/shared/lib/hooks/use-ref-state";
import { useSetElementText, useDynamicHeight } from "@/shared/lib";
import type { MouseEvent } from "react";
import type { IProduct } from "@/entities/product";

const productsTableColumns: TTableColumn[] = [
  { columnTitle: "checkbox", width: "auto" },
  { columnTitle: "Product", width: "3fr" },
  { columnTitle: "Status", width: "0.5fr" },
  { columnTitle: "Brand", width: "1fr" },
  { columnTitle: "Price", width: "0.7fr" },
  { columnTitle: "Variants", width: "0.5fr" },
  { columnTitle: "Inventory", width: "1fr" },
  { columnTitle: "Last modified", width: "1.5fr" },
  { columnTitle: "Actions", width: "1fr" },
];

export const AdminAllProductsPage = () => {
  const router = useRouter();
  const { refs } = useRefState();
  useSetElementText(refs?.titleRef?.current, "All Products");

  const height = useDynamicHeight({
    refElements: [refs.paramsFilterForm, refs.topPanelRef, refs.adminHeader],
    fixedHeights: [50, 56],
  });

  const {
    queryMeta,
    changePage,
    products,
    handleSubmit,
    formParams,
    setFormParams,
    isFetching,
    refetch,
  } = useProductsQueries();

  const {
    selected,
    toggleSelectOne,
    toggleSelectAll,
    checkIfSelected,
    isAllSelected,
    setSelected,
  } = useSelectable(products, "_id");

  const handleRowClick = (_: MouseEvent<HTMLTableRowElement>, id: string) => {
    router.push(`/admin/products/edit/${id}`);
  };

  const renderRow = ({ data, isLastEl }: TRenderTableRowProps<IProduct>) => (
    <ProductRow
      isLastEl={isLastEl}
      productData={data}
      isSelected={checkIfSelected(data)}
      toggleSelectOne={toggleSelectOne}
    />
  );

  return (
    <div className="grow flex flex-col">
      <ProductsTopParamsForm
        sortOptions={[...ProductSortOptions]}
        params={formParams}
        onSubmit={handleSubmit}
        setParams={setFormParams}
        showStatusFilter={true}
      />

      <DeleteSelectedProductsButton
        productIds={selected as string[]}
        onDeleted={() => {
          setSelected([]);
          refetch();
        }}
      />

      <TabularData
        style={{ height: `${height}px` }}
        classNameObj={{ containerDiv: "overflow-y-auto" }}
        toggleSelectAll={toggleSelectAll}
        isAllSelected={isAllSelected}
        columns={productsTableColumns}
        data={products}
        onRowClick={handleRowClick}
        renderRow={renderRow}
        dataLoading={isFetching}
        noDataText="No products"
      />

      {queryMeta?.totalPages > 0 && (
        <div className="h-[56px]! shrink-0! border-t border-zinc-200 mt-auto flex items-center justify-center">
          <Pagination
            totalPages={queryMeta.totalPages}
            currentPage={queryMeta.page}
            setCurrentPage={changePage}
          />
        </div>
      )}

    </div>
  );
};
