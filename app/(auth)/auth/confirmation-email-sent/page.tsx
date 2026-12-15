import type { Metadata } from "next";
import { Suspense } from "react";
import { ConfirmationEmailSentPage } from "@/_pages/confirmation-email-sent";

export const metadata: Metadata = {
  title: "Confirmation Email Sent | Lumora",
};

const ConfirmationEmailSentRoute = () => {
  return (
    <Suspense>
      <ConfirmationEmailSentPage />
    </Suspense>
  );
};

export default ConfirmationEmailSentRoute;
