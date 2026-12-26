"use client";

// core
import {
  TabularData,
  TRenderTableRowProps,
  TTableColumn,
} from "@/shared/ui/TabularData";
import { TrackOrderTableProductRow } from "./TrackOrderTableProductRow";
import type { TPopulatedCartItem } from "@/entities/cart";

interface ICurProductsProps {
  data: TPopulatedCartItem[];
}

const columns: TTableColumn[] = [
  { columnTitle: "Products", width: "3fr" },
  { columnTitle: "Price", width: "1fr" },
  { columnTitle: "Quantity", width: "1fr" },
  { columnTitle: "Subtotal", width: "1fr" },
];

const renderRow = ({
  data,
  isLastEl,
}: TRenderTableRowProps<TPopulatedCartItem>) => (
  <TrackOrderTableProductRow data={data} isLastEl={isLastEl} />
);

export const CurProducts = ({ data }: ICurProductsProps) => {
  return (
    <div className="md:border-b border-zinc-200 mb-12">
      <TabularData
        classNameObj={{
          heading:
            "first:!pl-4 first:md:!pl-6 first:lg:!pl-8 last:!pr-4 last:md:!pr-6 last:lg:!pr-8",
          containerDiv: "min-h-[17rem]",
        }}
        columns={columns}
        noDataText="No order was tracked"
        data={data ?? []}
        renderRow={renderRow}
      />
    </div>
  );
};
