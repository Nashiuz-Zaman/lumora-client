"use client";

// Components
import { Pagination } from "@/shared/ui/Pagination";
import { TabularData, TRenderTableRowProps, TTableColumn } from "@/shared/ui/TabularData";
import { CustomersTopParamsForm } from "./CustomersTopParamsForm";
import {
  BlockedCustomerRow,
  CustomerSelectionAction,
} from "@/features/manage-customers";

// Hooks
import { useSelectable } from "@/shared/lib";
import { useRefState } from "@/shared/lib/hooks/use-ref-state";
import { useSetElementText } from "@/shared/lib";
import { useDynamicHeight } from "@/shared/lib";
import { useCustomersQueries } from "@/features/manage-customers";
import { useRef } from "react";

// Constants
import { UserStatus } from "@/entities/user";
import { OrderSortOptions } from "@/entities/order";

// Utilities

// Types
import type { IPaginatedCustomer } from "@/entities/customer";

// Redux / API
const columns: TTableColumn[] = [
  { columnTitle: "checkbox", width: "auto" }, // checkbox only
  { columnTitle: "Avatar", width: "auto" }, // avatar image
  { columnTitle: "Name", width: "0.35fr" },
  { columnTitle: "Phone", width: "0.3fr" },
  { columnTitle: "Email", width: "0.45fr" },
  { columnTitle: "Joined At", width: "0.35fr" },
  { columnTitle: "Last Login", width: "0.35fr" },
];

export const BlockedCustomersPage = () => {
  const tableActionsBlockRef = useRef(null);
  const { refs } = useRefState();
  useSetElementText(refs?.titleRef?.current, "Blocked Customers");
  const {
    customers,
    queryMeta,
    isFetching,
    formParams,
    setFormParams,
    handleSubmit,
    changePage,
    refetch,
  } = useCustomersQueries({ status: UserStatus.blocked });

  const {
    selected,
    toggleSelectOne,
    toggleSelectAll,
    checkIfSelected,
    isAllSelected,
  } = useSelectable<IPaginatedCustomer, "userId">(customers, "userId");

  const renderRow = ({
    data,
    isLastEl,
  }: TRenderTableRowProps<IPaginatedCustomer>) => (
    <BlockedCustomerRow
      customer={data}
      isSelected={checkIfSelected(data)}
      toggleSelectOne={toggleSelectOne}
      isLastEl={isLastEl}
    />
  );

  const height = useDynamicHeight({
    refElements: [
      refs.paramsFilterForm,
      refs.topPanelRef,
      refs.adminHeader,
      tableActionsBlockRef,
    ],
    fixedHeights: [queryMeta?.totalPages > 1 ? 56 : 0],
  });

  return (
    <div className="grow flex flex-col">
        <CustomersTopParamsForm
          params={formParams}
          sortOptions={[...OrderSortOptions]}
          setParams={setFormParams}
          onSubmit={handleSubmit}
          className="!border-b-0"
        />

        <CustomerSelectionAction
          actionRef={tableActionsBlockRef}
          customerIds={selected as string[]}
          status="blocked"
          onSuccess={refetch}
        />

        <TabularData<IPaginatedCustomer>
          style={{ height: `${height}px` }}
          classNameObj={{ headingRow: "bg-white" }}
          columns={columns}
          data={customers}
          noDataText="No customers found"
          renderRow={renderRow}
          dataLoading={isFetching}
          isAllSelected={isAllSelected}
          toggleSelectAll={toggleSelectAll}
        />

        {queryMeta?.totalPages > 1 && (
          <div className="h-[56px]! shrink-0! border-t border-zinc-200 mt-auto flex items-center justify-center">
            <Pagination
              totalPages={queryMeta?.totalPages}
              currentPage={queryMeta?.page}
              setCurrentPage={changePage}
            />
          </div>
        )}
    </div>
  );
};
