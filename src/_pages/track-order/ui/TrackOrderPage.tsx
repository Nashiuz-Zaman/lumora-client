import { Suspense } from "react";
import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import { OrderTrackingFormAndPanel } from "./OrderTrackingFormAndPanel";

export const TrackOrderPage = () => {
  return (
    <>
      <div
        style={{
          backgroundImage:
            "url(https://res.cloudinary.com/diwzuhlc3/image/upload/v1760734464/lumora/track-order/track-order_vf3i6o.webp)",
        }}
        className="w-full aspect-16/4 bg-position-[50%_60%]! bg-cover!"
      />
      <InnerContainer className="pt-10 mb-16">
        <h2 className="text-2xl lg:text-4xl font-semibold mb-3">
          Track Your Order
        </h2>
        <p className="mb-10 text-lg text-center md:text-left text-zinc-400">
          Efficient and transparent order monitoring at your fingertips.
        </p>
        <Suspense>
          <OrderTrackingFormAndPanel />
        </Suspense>
      </InnerContainer>
    </>
  );
};
