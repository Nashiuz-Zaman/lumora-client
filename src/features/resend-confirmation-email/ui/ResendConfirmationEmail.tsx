"use client";

import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";
import { IcfyIcon } from "@/shared/ui/IcfyIcon";
import { useResendConfirmationEmailMutation } from "../api/resendConfirmationEmailApi";
import { catchAsyncGeneral } from "@/shared/lib/utils";
import { useState, useEffect, useRef } from "react";
import {
  defaultCooldownTime,
  cooldownStorageName,
} from "../config/constants";

export const ResendConfirmationEmail = ({ email }: { email: string }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isCooldown, setIsCooldown] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [resendConfirmationEmail] = useResendConfirmationEmailMutation();

  const startCooldown = (expiresAt: number) => {
    setIsCooldown(true);
    localStorage.setItem(cooldownStorageName, expiresAt.toString());

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setIsCooldown(false);
      localStorage.removeItem(cooldownStorageName);
      timeoutRef.current = null;
    }, expiresAt - Date.now());
  };

  useEffect(() => {
    const savedTime = localStorage.getItem(cooldownStorageName);

    if (!savedTime) {
      const cooldownUntil = Date.now() + defaultCooldownTime * 60 * 1000;
      startCooldown(cooldownUntil);
    } else if (+savedTime > Date.now()) {
      startCooldown(+savedTime);
    } else {
      localStorage.removeItem(cooldownStorageName);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, []);

  const resendEmail = catchAsyncGeneral(
    async () => {
      setIsLoading(true);

      const { data } = await resendConfirmationEmail({
        email,
      }).unwrap();

      if (data?.status === "success") {
        const cooldownUntil = Date.now() + defaultCooldownTime * 60 * 1000;
        startCooldown(cooldownUntil);
      }
    },
    {
      onFinally: () => {
        setIsLoading(false);
      },
    }
  );
  return (
    <section className="w-[60%] p-10 text-center bg-white">
      <IcfyIcon
        className="text-green-500 text-7xl mx-auto mb-6"
        icon="lets-icons:check-fill"
      />

      <h2 className="text-2xl font-semibold mb-4">Confirmation Email Sent</h2>

      <p className="text-zinc-600 mb-6 leading-relaxed">
        We’ve sent a confirmation email to{" "}
        <span className="font-medium text-primary">{email}</span>. <br />
        Please check your inbox and spam folders to verify your account.
      </p>

      {isCooldown && (
        <p className="mb-6 text-sm text-yellow-600 font-medium">
          You can request again after {defaultCooldownTime} minutes.
        </p>
      )}

      <ButtonBtn
        isLoading={isLoading}
        onClick={resendEmail}
        className="primary-classes! !rounded-full mx-auto"
        disabled={isCooldown}
      >
        Resend Email
      </ButtonBtn>
    </section>
  );
};
