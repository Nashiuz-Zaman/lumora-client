"use client";

// Components
import { Pagination } from "@/shared/ui/Pagination";
import { TabularData, TRenderTableRowProps, TTableColumn } from "@/shared/ui/TabularData";

// Providers
import {ProtectedRouteProvider} from "@/_app";

// Hooks
import { useRefState } from "@/shared/lib/hooks/use-ref-state";
import { useSetElementText } from "@/shared/lib";
import { useDynamicHeight } from "@/shared/lib";
import { usePaymentQueries } from "@/features/manage-transactions";

// Constants
import { UserRoles } from "@/entities/user";
import { PaymentSortOptions, PaymentType } from "@/entities/payment";

// Types
import type { IPayment } from "@/entities/payment";

// Rows
import { RefundRow } from "./RefundRow";
import { PaymentsTopParamsForm } from "../shared/PaymentsTopParamsForm";

const columns: TTableColumn[] = [
  { columnTitle: "Order ID", width: "0.15fr" },
  { columnTitle: "Customer", width: "0.2fr" },
  { columnTitle: "Email", width: "0.3fr" },
  { columnTitle: "Refunded at", width: "0.2fr" },
  { columnTitle: "Amount", width: "0.15fr" },
  { columnTitle: "Type", width: "0.2fr" },
  { columnTitle: "Refund Reason", width: "0.4fr" },
];

export const RefundsMain = () => {
  const { refs } = useRefState();
  useSetElementText(refs?.titleRef?.current, "Refunds");
  const { admin, superAdmin } = UserRoles;

  const {
    payments,
    queryMeta,
    isFetching,
    formParams,
    setFormParams,
    handleSubmit,
    changePage,
  } = usePaymentQueries({
    transactionType: PaymentType.refund,
    extraLimitFields: ["refundReason", "updatedAt"],
  });

  const renderRow = ({ data, isLastEl }: TRenderTableRowProps<IPayment>) => (
    <RefundRow paymentData={data} isLastEl={isLastEl} />
  );

  const height = useDynamicHeight({
    refElements: [refs.paramsFilterForm, refs.topPanelRef, refs.adminHeader],
    fixedHeights: [queryMeta?.totalPages > 1 ? 56 : 0],
  });

  return (
    <ProtectedRouteProvider allowedRoles={[admin, superAdmin]}>
      <div className="grow flex flex-col">
        <PaymentsTopParamsForm
          params={formParams}
          sortOptions={[...PaymentSortOptions]}
          setParams={setFormParams}
          onSubmit={handleSubmit}
          className="!border-b-0"
        />

        <TabularData<IPayment>
          style={{ height: `${height}px` }}
          classNameObj={{ headingRow: "bg-white" }}
          columns={columns}
          data={payments}
          noDataText="No payments found"
          renderRow={renderRow}
          dataLoading={isFetching}
        />

        {queryMeta?.totalPages > 1 && (
          <div className="!h-[56px] !shrink-0 border-t border-zinc-200 mt-auto flex items-center justify-center">
            <Pagination
              totalPages={queryMeta?.totalPages}
              currentPage={queryMeta?.page}
              setCurrentPage={changePage}
            />
          </div>
        )}
      </div>
    </ProtectedRouteProvider>
  );
};
