"use client";

// components
import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";
import { InputCheckbox } from "@/shared/ui/InputCheckbox";
import { TruckIcon } from "@/shared/ui/icons/TruckIcon";
import { WarningIcon } from "@/shared/ui/icons/WarningIcon";

// hooks
import { TUseSelectableReturn } from "@/shared/lib";

// types
import type { IOrder } from "@/entities/order";

// utils
import { formatDateTime } from "@/shared/lib/utils";
import { formatPrice } from "@/shared/lib/utils";

interface IConfirmedOrderRowProps {
  orderData: IOrder;
  isSelected: boolean;
  toggleSelectOne?: TUseSelectableReturn<IOrder, "_id">["toggleSelectOne"];
  setSingle: (id: IOrder["_id"]) => void;
  functions?: {
    openShippingModal?: () => void;
    openCancelModal?: () => void;
    [key: string]: (() => void) | undefined;
  };
  isLastEl?: boolean;
}

export const ConfirmedOrderRow = ({
  orderData,
  isSelected,
  toggleSelectOne,
  setSingle,
  functions = {},
  isLastEl,
}: IConfirmedOrderRowProps) => {
  const cellClasses = `font-medium text-sm px-4 py-3 flex items-center ${
    !isLastEl ? "border-b border-zinc-200" : ""
  }`;

  if (!orderData) return null;

  return (
    <>
      {/* Checkbox */}
      <td className={cellClasses + " !pl-4 !pr-2"}>
        <InputCheckbox
          checked={isSelected}
          onChange={() => toggleSelectOne?.(orderData)}
        />
      </td>

      {/* Order ID */}
      <td className={cellClasses}>
        <p>{orderData.orderId}</p>
      </td>

      {/* Customer Name */}
      <td className={cellClasses}>{orderData.name}</td>

      {/* Phone */}
      <td className={cellClasses}>{orderData.phone ?? "-"}</td>

      {/* Email */}
      <td className={cellClasses + " break-all"}>{orderData.email}</td>

      {/* Updated Time */}
      <td className={cellClasses}>
        {orderData.updatedAt && formatDateTime(orderData.updatedAt)}
      </td>

      {/* Order Total */}
      <td className={cellClasses}>{formatPrice(orderData.total)}</td>

      {/* Invoice */}
      <td className={cellClasses}>
        {orderData.invoice ? (
          <a
            onClick={(e) => e.stopPropagation()}
            href={orderData.invoice}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 font-semibold underline"
          >
            View
          </a>
        ) : (
          "-"
        )}
      </td>

      {/* Actions */}
      <td className={cellClasses + " flex items-center gap-4"}>
        <ButtonBtn noPadding={true}
          onClick={() => {
            setSingle(orderData._id);
            functions?.openShippingModal?.();
          }}
          title="Ship Order"
          className="text-primary-light text-3xl"
        >
          <TruckIcon />
        </ButtonBtn>

        <ButtonBtn noPadding={true}
          onClick={() => {
            setSingle(orderData._id);
            functions?.openCancelModal?.();
          }}
          title="Cancel Order"
          className="text-red-500 text-xl"
        >
          <WarningIcon />
        </ButtonBtn>
      </td>
    </>
  );
};
