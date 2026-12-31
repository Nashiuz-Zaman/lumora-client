"use client";

// Components
import { Pagination } from "@/shared/ui/Pagination";
import { TabularData, TRenderTableRowProps, TTableColumn } from "@/shared/ui/TabularData";
import { ReturnsTopParamsForm } from "./ReturnsTopParamsForm";
import { PendingRequestRow } from "./PendingRequestRow";

// Hooks
import { useRefState } from "@/shared/lib/hooks/useRefState";
import { useSetElementText } from "@/shared/lib";
import { useDynamicHeight } from "@/shared/lib";
import { useReturnRequestQueries } from "@/features/return/manage-return-requests";

// Constants and types
import {
  ReturnRequestStatus,
  ReturnRequestSortOptions,
  type IReturnRequest,
} from "@/entities/return-request";
import { MouseEvent, useState } from "react";
import { ReturnRequestModal } from "@/features/return/process-return-request";

const columns: TTableColumn[] = [
  { columnTitle: "Order ID", width: "0.2fr" },
  { columnTitle: "Customer", width: "0.3fr" },
  { columnTitle: "Email", width: "0.45fr" },
  { columnTitle: "Phone", width: "0.3fr" },
  { columnTitle: "Created At", width: "0.35fr" },
  { columnTitle: "Reason", width: "0.4fr" },
  { columnTitle: "Invoice", width: "0.2fr" },
  { columnTitle: "Total", width: "0.2fr" },
];

export const PendingReturnRequestsPage = () => {
  const { refs } = useRefState();
  useSetElementText(refs?.titleRef?.current, "Pending Return Requests");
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
  } = useReturnRequestQueries({ requestStatus: ReturnRequestStatus.Pending });

  const renderRow = ({
    data,
    isLastEl,
  }: TRenderTableRowProps<IReturnRequest>) => (
    <PendingRequestRow requestData={data} isLastEl={isLastEl} />
  );

  const height = useDynamicHeight({
    refElements: [refs.paramsFilterForm, refs.topPanelRef, refs.adminHeader],
    fixedHeights: [queryMeta?.totalPages > 1 ? 56 : 0],
  });

  const handleRowClick = (_: MouseEvent<HTMLTableRowElement>, id: string) => {
    setSelectedRequestId(id);
  };

  return (
    <div className="grow flex flex-col">
        <ReturnsTopParamsForm
          params={formParams}
          sortOptions={[...ReturnRequestSortOptions]}
          setParams={setFormParams}
          onSubmit={handleSubmit}
          className="border-b-0!"
        />

        <TabularData<IReturnRequest>
          style={{ height: `${height}px` }}
          columns={columns}
          data={returnRequests}
          noDataText="No requests found"
          renderRow={renderRow}
          dataLoading={isFetching}
          onRowClick={handleRowClick}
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

        <ReturnRequestModal
          requestId={selectedRequestId}
          onClose={() => setSelectedRequestId(null)}
        />
    </div>
  );
};
