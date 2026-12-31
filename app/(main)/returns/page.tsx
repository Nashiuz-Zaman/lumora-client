import type { Metadata } from "next";
import { ReturnsPage } from "@/_pages/returns";

export const metadata: Metadata = {
  title: "Order Returns - Lumora",
  description: "Request a product return at Lumora. Easily submit your return request for eligible items with our simple, streamlined process.",
  openGraph: {
    title: "Order Returns - Lumora",
    description: "Request a product return at Lumora. Easily submit your return request for eligible items with our simple, streamlined process.",
    type: "website",
  },
};

const ReturnRequestPage = () => <ReturnsPage />;

export default ReturnRequestPage;
