"use client";

// Components
import { Pagination } from "@/shared/ui/Pagination";
import { TabularData, TRenderTableRowProps, TTableColumn } from "@/shared/ui/TabularData";
import { ReturnsTopParamsForm } from "./ReturnsTopParamsForm";

// Hooks
import { useSelectable } from "@/shared/lib";
import { useRefState } from "@/shared/lib/hooks/useRefState";
import { useSetElementText } from "@/shared/lib";
import { useDynamicHeight } from "@/shared/lib";
import { useReturnRequestQueries } from "@/features/return/manage-return-requests";
import { MouseEvent, useRef, useState } from "react";

// Constants and types
import {
  ReturnRequestSortOptions,
  ReturnRequestStatus,
  type IReturnRequest,
} from "@/entities/return-request";

// Redux / API
import { DeleteSelectedReturnRequestsAction } from "@/features/return/delete-return-requests";
import { ProcessedRequestRow } from "./ProcessedRequestRow";
import { ReturnRequestModal } from "@/features/return/process-return-request";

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
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(
    null,
  );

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
    setSelectedRequestId(id);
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

        <ReturnRequestModal
          requestId={selectedRequestId}
          onClose={() => setSelectedRequestId(null)}
        />
    </div>
  );
};
