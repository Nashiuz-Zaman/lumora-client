"use client";

import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import { LoadingSpinner } from "@/shared/ui/LoadingSpinner";
import { NoData } from "@/shared/ui/NoData";
import { Pagination } from "@/shared/ui/Pagination";
import { OrderCard } from "./OrderCard";
import { PageSection } from "./PageSection";
import { useOrderQueries } from "@/features/manage-orders";
import type { IOrderQueriesParams, TStatusValue } from "@/entities/order";
import { CustomerDashboardFilterForm } from "./CustomerDashboardFilterForm";
import type { IOrder } from "@/entities/order";
import type { TSortOptions } from "@/shared";
import { OrderStatus } from "@/entities/order";

const STATUSES = [
  { label: "All", value: "all" },
  ...Object.entries(OrderStatus)
    .map(([label, value]) => ({
      label,
      value,
    }))
    .filter(({ label }) => label !== "Pending"),
];

const SORT_OPTIONS = Object.freeze([
  { label: "Placed On", value: "createdAt" },
  { label: "Updated", value: "updatedAt" },
  { label: "Order Total", value: "total" },
] as const satisfies TSortOptions<IOrder>);

export const CustomerOrdersPage = () => {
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
    isPrivate: false,
    limit: 5,
  });

  return (
    <InnerContainer className="py-10 grow">
      <div className="w-full h-full flex flex-col">
        <CustomerDashboardFilterForm
          searchTitle="Search Orders"
          statusTitle="Order Status"
          formParams={
            {
              ...formParams,
              status:
                formParams.status === "all"
                  ? formParams.status
                  : Number(formParams.status) > 0
                    ? (Number(formParams.status) as TStatusValue)
                    : (1 as TStatusValue),
            } as IOrderQueriesParams
          }
          setFormParams={setFormParams}
          onSubmit={handleSubmit}
          sortOptions={[...SORT_OPTIONS]}
          statusOptions={STATUSES}
          placeholder="Search Orders by Order ID"
          roleLabel="Order"
        />

        <PageSection title="Your Orders" className="relative grow">
          {isFetching ? (
            <LoadingSpinner centered={true} />
          ) : (
            <div className="grid gap-4">
              {orders?.length === 0 ? (
                <NoData text="You have no orders" centered />
              ) : (
                orders?.map((order, idx) => (
                  <OrderCard
                    onCancelled={refetch}
                    key={order._id ?? idx}
                    order={order}
                  />
                ))
              )}
            </div>
          )}
        </PageSection>

        {queryMeta?.totalPages > 1 && (
          <div className="mt-8">
            <Pagination
              totalPages={queryMeta.totalPages}
              currentPage={queryMeta.page}
              setCurrentPage={changePage}
            />
          </div>
        )}
      </div>
    </InnerContainer>
  );
};
