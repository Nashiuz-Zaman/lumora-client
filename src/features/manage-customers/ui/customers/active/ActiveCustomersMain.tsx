"use client";

// Components
import { Pagination } from "@/shared/ui/Pagination";
import { TabularData, TRenderTableRowProps, TTableColumn } from "@/shared/ui/TabularData";
import { WarningIcon } from "@/shared/ui/icons/WarningIcon";
import { ButtonBtnTrans } from "@/shared/ui/buttons/ButtonBtnTrans";
import { CustomersTopParamsForm } from "../../shared/CustomersTopParamsForm";
import { ActiveCustomerRow } from "./ActiveCustomerRow";
import { ConfirmationModal } from "@/shared/ui/modals/ConfirmationModal";

// Providers
import { ProtectedRouteProvider } from "@/_app";

// Hooks
import { useModal } from "@/shared/lib/hooks/use-modal";
import { useSelectable } from "@/shared/lib";
import { useRefState } from "@/shared/lib/hooks/use-ref-state";
import { useSetElementText } from "@/shared/lib";
import { useDynamicHeight } from "@/shared/lib";
import { useCustomersQueries } from "@/features/manage-customers";
import { useRef } from "react";

// Constants
import { UserRoles, UserStatus } from "@/entities/user";
import { OrderSortOptions } from "@/entities/order";

// Utilities
import { catchAsyncGeneral } from "@/shared/lib/utils";
import { showToast } from "@/shared/lib/utils";

// Types
import type { IPaginatedCustomer } from "@/entities/customer";

// Redux / API
import { useBlockCustomersMutation } from "@/features/manage-customer-account";

const columns: TTableColumn[] = [
  { columnTitle: "checkbox", width: "auto" }, // checkbox only
  { columnTitle: "Avatar", width: "auto" }, // avatar image
  { columnTitle: "Name", width: "0.35fr" },
  { columnTitle: "Phone", width: "0.3fr" },
  { columnTitle: "Email", width: "0.45fr" },
  { columnTitle: "Joined At", width: "0.35fr" },
  { columnTitle: "Last Login", width: "0.35fr" },
];

export const ActiveCustomersMain = () => {
  const tableActionsBlockRef = useRef(null);
  const { refs } = useRefState();
  useSetElementText(refs?.titleRef?.current, "Active Customers");
  const { admin, superAdmin } = UserRoles;

  const {
    customers,
    queryMeta,
    isFetching,
    formParams,
    setFormParams,
    handleSubmit,
    changePage,
    refetch,
  } = useCustomersQueries({ status: UserStatus.active });

  const {
    selected,
    toggleSelectOne,
    toggleSelectAll,
    checkIfSelected,
    isAllSelected,
  } = useSelectable<IPaginatedCustomer, "userId">(customers, "userId");

  // Confirmation Modal
  const {
    isModalOpen: isConfirmModalOpen,
    openModal: openConfirmModal,
    closeModal: closeConfirmModal,
  } = useModal();

  const [blockCustomers, { isLoading }] = useBlockCustomersMutation();

  const handleBlockCustomers = catchAsyncGeneral(async () => {
    const res = await blockCustomers({
      _ids: (selected as string[]) ?? [],
    }).unwrap();

    if (res?.success) {
      showToast({ message: res.message });
      closeConfirmModal();
      refetch();
    }
  });

  const renderRow = ({
    data,
    isLastEl,
  }: TRenderTableRowProps<IPaginatedCustomer>) => (
    <ActiveCustomerRow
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
    <ProtectedRouteProvider allowedRoles={[admin, superAdmin]}>
      <div className="grow flex flex-col">
        <CustomersTopParamsForm
          params={formParams}
          sortOptions={[...OrderSortOptions]}
          setParams={setFormParams}
          onSubmit={handleSubmit}
          className="!border-b-0"
        />

        <ButtonBtnTrans
          ref={tableActionsBlockRef}
          onClick={() => openConfirmModal()}
          className="text-red-600 font-inherit ml-auto px-4 !h-[50px] shrink-0"
          disabled={selected.length < 1}
        >
          <WarningIcon />
          Block Selected
        </ButtonBtnTrans>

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

      {/* Confirmation Modal for Blocking */}
      <ConfirmationModal
        show={isConfirmModalOpen}
        isLoading={isLoading}
        message={`Block ${selected.length} customer(s)?`}
        onConfirm={handleBlockCustomers}
        onCancel={closeConfirmModal}
        isAnimated
      />
    </ProtectedRouteProvider>
  );
};
