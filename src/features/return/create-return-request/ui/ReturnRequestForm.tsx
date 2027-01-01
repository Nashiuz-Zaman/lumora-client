"use client";

import { useForm } from "react-hook-form";
import { ReturnReasons } from "@/entities/returns";
import {
  ButtonBtn,
  ErrorMessage,
  FileUploadField,
  InputField,
  SelectField,
  TextArea,
} from "@/shared/ui";
import { useReturnRequestSubmission } from "../model/use-return-request-submission";
import type { IReturnRequestFormValues } from "../model/return-request-form";

export const ReturnRequestForm = () => {
  const { submit, isUploading } = useReturnRequestSubmission();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    watch,
    formState: { errors },
  } = useForm<IReturnRequestFormValues>();

  const invoiceFile = watch("invoiceFile");
  const imageFiles = watch("proofFiles");

  const onSubmit = handleSubmit(async (values) => {
    const result = await submit(values);

    if (result.success) {
      reset();
      return;
    }

    setError("root", { message: result.message });
  });

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {/* Global Error */}
      {errors.root?.message && <ErrorMessage text={errors.root.message} />}

      {/* Order ID */}
      <InputField
        labelText="Order ID"
        labelTextClassName="font-semibold"
        placeholder="Enter your order ID"
        {...register("orderId", { required: "Order ID is required" })}
        error={errors.orderId?.message}
      />

      {/* Return Reason */}
      <SelectField
        labelText="Return Reason"
        labelTextClassName="font-semibold"
        placeholder="Select a reason"
        options={ReturnReasons.map((el) => ({ text: el, value: el }))}
        {...register("reason", { required: "Return reason is required" })}
        error={errors.reason?.message}
      />

      {/* Description */}
      <TextArea
        labelText="Issue Description"
        labelTextClassName="font-semibold"
        placeholder="Briefly describe the issue"
        {...register("description", { required: "Description is required" })}
        error={errors.description?.message}
      />

      {/* Invoice File */}
      <FileUploadField
        labelText="Upload Invoice"
        buttonText="Choose File"
        icon="mdi:paperclip"
        accept=".pdf,.jpg,.png,.jpeg"
        {...register("invoiceFile", {
          required: "Invoice file is required",
          validate: (files) =>
            files?.[0]?.size < 5 * 1024 * 1024 ||
            "File must be smaller than 5MB",
        })}
        files={invoiceFile}
        error={errors.invoiceFile}
      />

      {/* Optional Photos */}
      <FileUploadField
        labelText="Upload Photos (optional)"
        buttonText="Choose Images"
        icon="mdi:image-multiple-outline"
        accept="image/*"
        multiple
        {...register("proofFiles")}
        files={imageFiles}
        error={errors.proofFiles}
        className="mb-10!"
      />

      <ButtonBtn
        type="submit"
        isLoading={isUploading}
        className="primary-classes! ml-auto"
      >
        Submit Return Request
      </ButtonBtn>
    </form>
  );
};
