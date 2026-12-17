import { DashboardCollectionCard } from "@/shared/ui/DashboardCollectionCard";
import { DashboardPageHeading } from "@/shared/ui/DashboardPageHeading";
import { InnerContainer } from "@/shared/ui/containers/InnerContainer";

export const AdminUsersPage = () => (
  <InnerContainer className="grow">
    <div className="py-10">
      <DashboardPageHeading className="mb-6" text="Users" />
      <section>
        <h2 className="text-xl font-semibold mb-4 capitalize">Customers</h2>
        <div className="grid gap-4 xl:gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <DashboardCollectionCard
            href="/admin/users/customers/active"
            noDeleteBtn={true}
            title="Active"
          />
          <DashboardCollectionCard
            href="/admin/users/customers/blocked"
            noDeleteBtn={true}
            title="Blocked"
          />
        </div>
      </section>
    </div>
  </InnerContainer>
);
