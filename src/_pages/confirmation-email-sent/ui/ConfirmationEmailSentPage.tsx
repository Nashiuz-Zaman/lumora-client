"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { ResendConfirmationEmail } from "@/features/resend-confirmation-email";

export const ConfirmationEmailSentPage = () => {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const router = useRouter();

  useEffect(() => {
    if (!email) {
      router.push("/");
    }
  }, [email, router]);

  if (!email) return null;

  return (
    <div className="flex items-center justify-center w-full h-full">
      <ResendConfirmationEmail email={email} />
    </div>
  );
};
