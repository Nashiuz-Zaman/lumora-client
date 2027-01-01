"use client";

import { useState } from "react";
import { useLazyGetSignedUrlQuery } from "@/shared/api";
import { showToast, uploadFileWithSignedUrl } from "@/shared/lib";
import {
  useCreateReturnRequestMutation,
  type ICreateReturnRequestPayload,
} from "../api/create-return-request";
import type { IReturnRequestFormValues } from "./return-request-form";

export type TReturnRequestSubmissionResult =
  | { success: true; message?: string }
  | { success: false; message: string };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const getErrorMessage = (error: unknown): string => {
  if (typeof error === "string") return error;
  if (error instanceof Error && error.message) return error.message;

  if (isRecord(error)) {
    const data = error.data;
    if (typeof data === "string") return data;
    if (isRecord(data) && typeof data.message === "string") return data.message;
  }

  return "Something went wrong";
};

export const useReturnRequestSubmission = (): {
  submit: (
    values: IReturnRequestFormValues,
  ) => Promise<TReturnRequestSubmissionResult>;
  isUploading: boolean;
} => {
  const [submitReturnRequest] = useCreateReturnRequestMutation();
  const [getSignedUrl] = useLazyGetSignedUrlQuery();
  const [isUploading, setIsUploading] = useState(false);

  const submit = async (
    values: IReturnRequestFormValues,
  ): Promise<TReturnRequestSubmissionResult> => {
    setIsUploading(true);

    try {
      const invoice = values.invoiceFile?.[0];

      if (!invoice) {
        return { success: false, message: "Invoice file is required" };
      }

      const invoiceUrl = await uploadFileWithSignedUrl(invoice, getSignedUrl);

      const proofFiles = values.proofFiles
        ? Array.from(values.proofFiles)
        : [];
      const proofFileUrls = await Promise.all(
        proofFiles.map((file) => uploadFileWithSignedUrl(file, getSignedUrl)),
      );

      const payload: ICreateReturnRequestPayload = {
        orderId: values.orderId,
        reason: values.reason,
        description: values.description,
        invoice: invoiceUrl,
        files: proofFileUrls,
      };

      const res = await submitReturnRequest(payload).unwrap();

      if (!res.success) {
        return {
          success: false,
          message: res.message ?? "Failed to submit return request.",
        };
      }

      showToast({ message: res.message ?? "Return request submitted successfully." });

      return { success: true, message: res.message };
    } catch (error: unknown) {
      return { success: false, message: getErrorMessage(error) };
    } finally {
      setIsUploading(false);
    }
  };

  return { submit, isUploading };
};
