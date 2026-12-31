"use client";

// Components
import { Pagination } from "@/shared/ui/Pagination";
import { TabularData, TRenderTableRowProps, TTableColumn } from "@/shared/ui/TabularData";
import { ReturnsTopParamsForm } from "./ReturnsTopParamsForm";

// Hooks
import { useSelectable } from "@/shared/lib";
import { useRefState } from "@/shared/lib/hooks/use-ref-state";
import { useSetElementText } from "@/shared/lib";
import { useDynamicHeight } from "@/shared/lib";
import { useReturnRequestQueries } from "@/entities/return-request";
import { MouseEvent, useRef } from "react";

// Constants
import { ReturnRequestSortOptions, ReturnRequestStatus } from "@/entities/return-request";

// Utilities

// Types
import type { IReturnRequest } from "@/entities/return-request";

// Redux / API
import { DeleteSelectedReturnRequestsAction } from "@/features/return/delete-return-requests";
import { ProcessedRequestRow } from "@/entities/return-request";
import { useDispatch } from "react-redux";
import {
  setIsRequestModalOpen,
  setRequestId,
} from "@/entities/return-request";
import { setBackdropOpen } from "@/_app/store/model/backdropSlice";

const columns: TTableColumn[] = [
  { columnTitle: "checkbox", width: "auto" },
  { columnTitle: "Order ID", width: "0.2fr" },
  { columnTitle: "Customer", width: "0.3fr" },
  { columnTitle: "Email", width: "0.4fr" },
  { columnTitle: "Phone", width: "0.2fr" },
  { columnTitle: "Approved At", width: "0.35fr" },
  { columnTitle: "Reason", width: "0.4fr" },
  { columnTitle: "Invoice", width: "0.2fr" },
  { columnTitle: "Total", width: "0.2fr" },
];

export const ApprovedReturnRequestsPage = () => {
  const tableActionsBlockRef = useRef(null);
  const { refs } = useRefState();
  useSetElementText(refs?.titleRef?.current, "Approved Return Requests");
  const dispatch = useDispatch();

  const {
    returnRequests,
    queryMeta,
    isFetching,
    formParams,
    setFormParams,
    handleSubmit,
    changePage,
    refetch,
  } = useReturnRequestQueries({ requestStatus: ReturnRequestStatus.Approved });

  const {
    selected,
    toggleSelectOne,
    toggleSelectAll,
    checkIfSelected,
    isAllSelected,
  } = useSelectable(returnRequests, "_id");

  const renderRow = ({
    data,
    isLastEl,
  }: TRenderTableRowProps<IReturnRequest>) => (
    <ProcessedRequestRow
      requestData={data}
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

  const handleRowClick = (_: MouseEvent<HTMLTableRowElement>, id: string) => {
    dispatch(setRequestId(id));
    dispatch(setBackdropOpen(true));
    dispatch(setIsRequestModalOpen(true));
  };

  return (
    <div className="grow flex flex-col">
        {/* Filter and sorting form */}
        <ReturnsTopParamsForm
          params={formParams}
          sortOptions={[...ReturnRequestSortOptions]}
          setParams={setFormParams}
          onSubmit={handleSubmit}
          className="border-b-0!"
        />

        {/* Delete selected button */}
        <DeleteSelectedReturnRequestsAction
          actionRef={tableActionsBlockRef}
          requestIds={selected as string[]}
          requestStatus="approved"
          onSuccess={refetch}
        />

        {/* Table */}
        <TabularData<IReturnRequest>
          style={{ height: `${height}px` }}
          classNameObj={{ headingRow: "bg-white" }}
          columns={columns}
          data={returnRequests}
          noDataText="No requests found"
          renderRow={renderRow}
          dataLoading={isFetching}
          isAllSelected={isAllSelected}
          toggleSelectAll={toggleSelectAll}
          onRowClick={handleRowClick}
        />

        {/* Pagination */}
        {queryMeta?.totalPages > 1 && (
          <div className="h-14! border-t border-zinc-200 mt-auto flex items-center justify-center">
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
