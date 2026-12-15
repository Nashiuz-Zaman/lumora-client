import type { Metadata } from "next";
import { ReturnsPage } from "@/_pages/returns";

export const metadata: Metadata = {
  title: "Order Returns - Lumora",
};

const ReturnRequestPage = () => <ReturnsPage />;

export default ReturnRequestPage;
