"use client";

import { useRouter } from "next/navigation";
import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";
import { IcfyIcon } from "@/shared/ui/IcfyIcon";
import { InputField } from "@/shared/ui/InputField";
import { useForm, type SubmitHandler } from "react-hook-form";
import type { IOrder } from "@/entities/order";

interface ITrackingFormValues {
  orderId: NonNullable<IOrder["orderId"]>;
}

export const OrderTrackingForm = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ITrackingFormValues>();

  const onSubmit: SubmitHandler<ITrackingFormValues> = async (data) => {
    router.push(`/track-order?id=${encodeURIComponent(data.orderId)}`);
  };

  return (
    <div className="bg-white border shadow-lg rounded-lg h-max border-zinc-100 p-8">
      <form onSubmit={handleSubmit(onSubmit)}>
        <InputField
          labelText="Order ID"
          placeholder="Your Order ID"
          labelContainerClassName="mb-3 font-semibold"
          inputClassName="rounded-md"
          error={errors.orderId?.message || ""}
          {...register("orderId", {
            required: "Order ID is required",
            pattern: {
              value: /^ORD\d{4}\d+$/, // Must start with "ORD" and then digits
              message: 'Order ID must start with "ORD" followed by numbers',
            },
          })}
        />

        <ButtonBtn
          type="submit"
          className="mt-10 !rounded-full !w-full md:!w-[80%] primary-classes! mx-auto"
        >
          <IcfyIcon icon="entypo:location" />
          Track Order
        </ButtonBtn>
      </form>
    </div>
  );
};
