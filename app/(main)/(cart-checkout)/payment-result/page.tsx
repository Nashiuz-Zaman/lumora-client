import type { Metadata } from "next";
import { Suspense } from "react";
import { PaymentResultPage } from "@/_pages/payment-result";

export const metadata: Metadata = {
  title: "Payment Result",
};

const PaymentResultRoute = () => {
  return (
    <Suspense>
      <PaymentResultPage />
    </Suspense>
  );
};

export default PaymentResultRoute;
