"use client";

import Image from "next/image";
import startCase from "lodash/startCase";
import type { TPopulatedCartItem } from "@/entities/cart";
import type {
  IRemoveCartItemRequest,
  IUpdateCartQtyRequest,
} from "../api/manage-cart.types";
import { formatPrice } from "@/shared/lib/utils";

interface ICartItemCardProps {
  item: TPopulatedCartItem;
  updateQuantity: (args: { data: IUpdateCartQtyRequest }) => Promise<unknown>;
  removeItem: (args: { data: IRemoveCartItemRequest }) => Promise<unknown>;
  isCartMutating: boolean;
}

// --- COMPONENT ---
export const CartItemCard = ({
  item,
  updateQuantity,
  removeItem,
  isCartMutating,
}: ICartItemCardProps) => {
  const excludedKeys = [
    "_id",
    "id",
    "sku",
    "price",
    "oldPrice",
    "discountPercentage",
    "stock",
  ];
  const variantSpecs = Object.entries(item.variant).filter(
    ([key]) => !excludedKeys.includes(key),
  );

  return (
    <div className="bg-white rounded-xl border border-zinc-100 p-6 transition-all duration-300 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr_0.1fr] gap-6 items-start">
        {/* Thumbnail */}
        <div className="w-24 order-1 md:order-0 h-24 overflow-hidden flex items-center justify-center">
          {item.product.defaultImage ? (
            <Image
              src={item.product.defaultImage}
              alt={item.product.title || "Product Image"}
              width={300}
              height={300}
              className="object-contain w-full h-full"
            />
          ) : (
            <span className="text-zinc-50 text-3xl">No Image</span>
          )}
        </div>

        {/* Product Info */}
        <div className="min-w-0 order-2 md:order-1">
          <h3 className="line-clamp-3 font-semibold mb-2">
            {item.product.title || "Product name not found"}
          </h3>

          {/* Variant Details */}
          {variantSpecs?.length > 0 && (
            <div className="grid grid-cols-2 gap-2 text-sm text-zinc-600 mb-3">
              {variantSpecs.map(([key, value]) => (
                <div key={key}>
                  <span className="font-semibold text-primary">
                    {startCase(key)}:
                  </span>{" "}
                  {String(value)}
                </div>
              ))}
            </div>
          )}

          {/* Quantity + Price */}
          <div className="grid grid-cols-[auto_1fr] items-center gap-4">
            <div className="flex items-center space-x-3">
              <button
                type="button"
                aria-label="Decrease quantity"
                className="w-10 h-10 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus-visible:ring-2 focus-visible:ring-primary"
                onClick={() => {
                  updateQuantity({
                    data: {
                      cartItemId: item._id || "",
                      quantity: item.quantity - 1,
                    },
                  });
                }}
                disabled={item.quantity <= 1 || isCartMutating}
              >
                −
              </button>

              <span className="w-12 text-center font-semibold text-lg" aria-live="polite">
                {item.quantity}
              </span>

              <button
                type="button"
                aria-label="Increase quantity"
                className="w-10 h-10 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus-visible:ring-2 focus-visible:ring-primary"
                onClick={() => {
                  updateQuantity({
                    data: {
                      cartItemId: item._id || "",
                      quantity: item.quantity + 1,
                    },
                  });
                }}
                disabled={
                  item.quantity >= item.variant.stock! || isCartMutating
                }
              >
                +
              </button>
            </div>

            <div className="text-right">
              <div className="text-xl font-bold mb-1">
                {formatPrice((item.variant.price ?? 0) * item.quantity)}
              </div>
              <div className="text-sm text-zinc-500">
                {formatPrice(item.variant.price ?? 0)} each
              </div>
            </div>
          </div>
        </div>

        {/* Remove */}
        <button
          type="button"
          aria-label="Remove item from cart"
          title="Remove Product"
          className="w-10 order-0 md:order-2 inline-block ml-auto h-10 rounded-full bg-red-100 hover:bg-red-200 text-red-600 flex items-center justify-center transition-colors duration-300 cursor-pointer focus-visible:ring-2 focus-visible:ring-red-500"
          onClick={() => removeItem({ data: { cartItemId: item._id ?? "" } })}
        >
          ✕
        </button>
      </div>
    </div>
  );
};
