import { ActiveCouponsPage } from "@/_pages/admin-coupons";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Active Coupons | Admin Panel",
};

const ActiveCouponsRoute = () => <ActiveCouponsPage />;

export default ActiveCouponsRoute;
