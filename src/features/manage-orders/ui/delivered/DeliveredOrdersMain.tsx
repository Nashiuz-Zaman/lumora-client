"use client";

import { Pagination } from "@/shared/ui/Pagination";
import { TabularData, TRenderTableRowProps, TTableColumn } from "@/shared/ui/TabularData";
import { ButtonBtnTrans } from "@/shared/ui/buttons/ButtonBtnTrans";
import { ArchiveIcon } from "@/shared/ui/icons/ArchiveIcon";
import { OrdersTopParamsForm } from "../shared/OrdersTopParamsForm";
import { ConfirmationModal } from "@/shared/ui/modals/ConfirmationModal";
import { ProtectedRouteProvider } from "@/_app";
import { DeliveredOrderRow } from "./DeliveredOrderRow";

import { useDynamicHeight } from "@/shared/lib";
import { useRefState } from "@/shared/lib/hooks/use-ref-state";
import { useSetElementText } from "@/shared/lib";
import { useOrderQueries } from "@/features/manage-orders";
import { useSelectable } from "@/shared/lib";
import { useModal } from "@/shared/lib/hooks/use-modal";
import { useRef } from "react";
import { UserRoles } from "@/entities/user";
import { OrderSortOptions, OrderStatus } from "@/entities/order";
import { catchAsyncGeneral } from "@/shared/lib/utils";
import { showToast } from "@/shared/lib/utils";
import type { IOrder } from "@/entities/order";
import { useArchiveOrdersMutation } from "@/features/manage-orders";

const columns: TTableColumn[] = [
  { columnTitle: "checkbox", width: "auto" },
  { columnTitle: "Order ID", width: "0.25fr" },
  { columnTitle: "Customer", width: "0.3fr" },
  { columnTitle: "Phone", width: "0.3fr" },
  { columnTitle: "Email", width: "0.4fr" },
  { columnTitle: "Shipped At", width: "0.4fr" },
  { columnTitle: "Status", width: "0.3fr" },
  { columnTitle: "Invoice", width: "0.2fr" },
  { columnTitle: "Total", width: "0.3fr" },
];

export const DeliveredOrdersMain = () => {
  const { refs } = useRefState();
  const tableActionsBlockRef = useRef(null);
  useSetElementText(refs?.titleRef?.current, "Delivered Orders");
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
  } = useOrderQueries({ orderStatus: OrderStatus.Delivered, isPrivate: true });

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
    <DeliveredOrderRow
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
          <div className="!h-[56px] border-t border-zinc-200 mt-auto flex items-center justify-center">
            <Pagination
              totalPages={queryMeta.totalPages}
              currentPage={queryMeta.page}
              setCurrentPage={changePage}
            />
          </div>
        )}

        <ConfirmationModal
          show={isModalOpen}
          message={`Archive ${selected.length} delivered order(s)?`}
          onConfirm={handleArchiveOrders}
          onCancel={closeModal}
          isAnimated
        />
      </div>
    </ProtectedRouteProvider>
  );
};
