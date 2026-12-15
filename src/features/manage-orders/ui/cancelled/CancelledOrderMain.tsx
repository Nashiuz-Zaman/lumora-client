"use client";

"use client";

// Components
import { Pagination } from "@/shared/ui/Pagination";
import { TabularData, TRenderTableRowProps, TTableColumn } from "@/shared/ui/TabularData";
import { ButtonBtnTrans } from "@/shared/ui/buttons/ButtonBtnTrans";
import { ArchiveIcon } from "@/shared/ui/icons/ArchiveIcon";
import { OrdersTopParamsForm } from "../shared/OrdersTopParamsForm";
import { CancelledOrderRow } from "./CancelledOrderRow";
import { ConfirmationModal } from "@/shared/ui/modals/ConfirmationModal";

// Providers
import { ProtectedRouteProvider } from "@/_app";

// Hooks
import { useOrderQueries } from "@/features/manage-orders";
import { useSelectable } from "@/shared/lib";
import { useRefState } from "@/shared/lib/hooks/use-ref-state";
import { useSetElementText } from "@/shared/lib";
import { useModal } from "@/shared/lib/hooks/use-modal";
import { useDynamicHeight } from "@/shared/lib";
import { useRef } from "react";

// Constants
import { UserRoles } from "@/entities/user";
import { OrderSortOptions, OrderStatus } from "@/entities/order";

// Utilities
import { catchAsyncGeneral } from "@/shared/lib/utils";
import { showToast } from "@/shared/lib/utils";

// Types
import type { IOrder } from "@/entities/order";

// Redux / API
import { useArchiveOrdersMutation } from "@/features/manage-orders";

const columns: TTableColumn[] = [
  { columnTitle: "checkbox", width: "auto" },
  { columnTitle: "Order ID", width: "0.2fr" },
  { columnTitle: "Customer", width: "0.3fr" },
  { columnTitle: "Phone", width: "0.3fr" },
  { columnTitle: "Email", width: "0.4fr" },
  { columnTitle: "Total", width: "0.25fr" },
  { columnTitle: "Invoice", width: "0.2fr" },
  { columnTitle: "Cancelled At", width: "0.3fr" },
  { columnTitle: "Reason", width: "0.4fr" },
];

export const CancelledOrdersMain = () => {
  const tableActionsBlockRef = useRef(null);
  const { refs } = useRefState();
  useSetElementText(refs?.titleRef?.current, "Cancelled Orders");
  const { admin, superAdmin } = UserRoles;
  const { closeModal, openModal, isModalOpen } = useModal();

  const {
    orders,
    queryMeta,
    isFetching,
    formParams,
    setFormParams,
    handleSubmit,
    changePage,
    refetch,
  } = useOrderQueries({
    orderStatus: OrderStatus.Cancelled,
    isPrivate: true,
    extraLimitFields: ["cancellationReason"],
  });

  const [archiveOrders, { isLoading: isArchiving }] =
    useArchiveOrdersMutation();

  const {
    selected,
    toggleSelectOne,
    toggleSelectAll,
    checkIfSelected,
    isAllSelected,
  } = useSelectable(orders, "_id");

  const renderRow = ({ data, isLastEl }: TRenderTableRowProps<IOrder>) => (
    <CancelledOrderRow
      orderData={data}
      isSelected={checkIfSelected(data)}
      functions={{ toggleSelectOne }}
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

  // confirm action for modal
  const handleArchiveOrders = catchAsyncGeneral(async () => {
    closeModal();
    const res = await archiveOrders({ _ids: selected as string[] }).unwrap();

    if (res?.success) {
      showToast({ message: res.message });
      refetch();
    }
  });

  return (
    <ProtectedRouteProvider allowedRoles={[admin, superAdmin]}>
      <div className="grow flex flex-col">
        <OrdersTopParamsForm
          params={formParams}
          sortOptions={[...OrderSortOptions]}
          setParams={setFormParams}
          onSubmit={handleSubmit}
          className="!border-b-0"
        />

        <ButtonBtnTrans
          ref={tableActionsBlockRef}
          onClick={openModal}
          isLoading={isArchiving}
          className="text-red-500 font-inherit ml-auto px-4 !h-[50px] shrink-0"
          disabled={selected.length < 1}
        >
          <ArchiveIcon className="text-2xl" />
          Archive Selected
        </ButtonBtnTrans>

        <TabularData<IOrder>
          style={{ height: `${height}px` }}
          classNameObj={{ headingRow: "bg-white" }}
          columns={columns}
          data={orders}
          noDataText="No orders found"
          renderRow={renderRow}
          dataLoading={isFetching}
          isAllSelected={isAllSelected}
          toggleSelectAll={toggleSelectAll}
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

        {/* Confirmation modal */}
        <ConfirmationModal
          show={isModalOpen}
          message={`Mark ${selected.length} order(s) as delivered?`}
          onConfirm={handleArchiveOrders}
          onCancel={closeModal}
          isAnimated
        />
      </div>
    </ProtectedRouteProvider>
  );
};
