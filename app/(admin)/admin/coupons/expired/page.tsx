import { ExpiredCouponsPage } from "@/_pages/admin-coupons";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Expired Coupons | Admin Panel",
};

const ExpiredCouponsRoute = () => <ExpiredCouponsPage />;

export default ExpiredCouponsRoute;
