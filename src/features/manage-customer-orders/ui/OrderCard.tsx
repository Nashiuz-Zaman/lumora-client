import type { IOrder } from "@/entities/order";
import { formatDateTime } from "@/shared/lib/utils";
import { formatPrice } from "@/shared/lib/utils";
import { getOrderStatusLabel, getOrderStatusTextColor } from "@/entities/order/lib/status-utils";

import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";
import { GoToIcon } from "@/shared/ui/icons/GoToIcon";
import { LinkBtn } from "@/shared/ui/buttons/LinkBtn";
import { LinkBtnTrans } from "@/shared/ui/buttons/LinkBtnTrans";
import { LocationIcon } from "@/shared/ui/icons/LocationIcon";
import { WarningIcon } from "@/shared/ui/icons/WarningIcon";
import { OrderStatus } from "@/entities/order";
import { OrderItemCard } from "./OrderItemCard";

interface IOrderCardProps {
  order: IOrder;
  onClick: (_id: string) => void;
}

export const OrderCard = ({ order, onClick }: IOrderCardProps) => {
  return (
    <div className="bg-white border border-zinc-100 rounded-lg shadow-md p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div onClick={(e) => e.stopPropagation()}>
          <h2 className="text-xl font-semibold text-zinc-800">
            Order #{order.orderId}
          </h2>

          <p className="text-sm text-zinc-500">
            Placed on {formatDateTime(order.createdAt!)} • {order.items.length}{" "}
            items
          </p>
        </div>

        <p className={`text-sm font-medium px-3 py-1 rounded-full`}>
          Status:{" "}
          <span className={getOrderStatusTextColor(order.status)}>
            {getOrderStatusLabel(order.status)}
          </span>
        </p>
      </div>

      <div className="grid grid-cols-1 2md:grid-cols-[2fr_1fr] gap-5 mb-6">
        {/* Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 h-[220px] overflow-y-auto">
          {order.items.map((item, i) => (
            <OrderItemCard key={i} item={item} />
          ))}
        </div>

        {/* Order summary */}
        <div className="bg-zinc-50 rounded-lg p-4 border border-zinc-100 h-max">
          <h3 className="font-semibold text-zinc-800 mb-3">Order Summary</h3>

          {/* Subtotal */}
          <div className="flex justify-between text-sm text-zinc-700 mb-1">
            <span>Subtotal</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>

          {/* Shipping */}
          {order.shippingFee !== undefined && (
            <div className="flex justify-between text-sm text-zinc-700 mb-1">
              <span>Shipping</span>
              <span className={order.shippingFee === 0 ? "text-green-600" : ""}>
                {order.shippingFee === 0
                  ? "Free"
                  : formatPrice(order.shippingFee)}
              </span>
            </div>
          )}

          {/* Tax */}
          {order.tax !== undefined && (
            <div className="flex justify-between text-sm text-zinc-700 mb-1">
              <span>Tax</span>
              <span>{formatPrice(order.tax)}</span>
            </div>
          )}

          {/* Discount */}
          {order.discount !== undefined && (
            <div className="flex justify-between text-sm text-zinc-700 mb-1">
              <span>Discount</span>
              <span className="text-red-600">
                -{formatPrice(order.discount)}
              </span>
            </div>
          )}

          {/* Total */}
          <div className="flex justify-between font-bold text-lg text-zinc-800 mt-3">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-between">
        {/* View invoice link */}
        <LinkBtnTrans
          href={order.invoice!}
          target="_blank"
          isExternal={true}
          className="text-primary font-medium hover:underline"
        >
          View Invoice <GoToIcon />
        </LinkBtnTrans>

        {/* Right side buttons */}
        <div className="flex space-x-3">
          <LinkBtn
            href={`/track-order?id=${order.orderId}`}
            className="primary-classes py-2! rounded-full! px-4!"
          >
            <LocationIcon />
            Track Order
          </LinkBtn>

          {order?.status < OrderStatus.Shipped && (
            <ButtonBtn
              onClick={() => onClick(order._id as string)}
              className="danger-classes rounded-full! px-4! py-2!"
            >
              <WarningIcon /> Cancel
            </ButtonBtn>
          )}
        </div>
      </div>
    </div>
  );
};
