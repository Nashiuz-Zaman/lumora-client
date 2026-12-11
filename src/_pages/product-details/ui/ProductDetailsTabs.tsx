"use client";

import { useState } from "react";
import SpecificationsTable from "./product-details-tabs/SpecificationsTable";
import type { IProduct } from "@/entities/product";
import { ProductVideos } from "./product-details-tabs/ProductVideos";
import { WarrantyDetails } from "./product-details-tabs/WarrantyDetails";

export const ProductDetailsTabs = ({ product }: { product: IProduct }) => {
  type TProductDetailTab = "specifications" | "warranty" | "videos";
  const [activeTab, setActiveTab] = useState<TProductDetailTab>("specifications");
  const tabs = [
    { id: "specifications", label: "Specifications" },
    { id: "warranty", label: "Warranty & Support" },
    { id: "videos", label: "Videos" },
  ] satisfies { id: TProductDetailTab; label: string }[];

  return (
    <div className="w-full mb-20 min-h-[10rem] flex flex-col">
      {/* Tabs */}
      <div className="flex border-b border-zinc-200 rounded-t-lg overflow-hidden">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2 text-sm font-medium transition-colors rounded-t-lg cursor-pointer -mb-[1px]
              ${
                activeTab === tab.id
                  ? "bg-primary border-x border-t border-zinc-200 text-zinc-50"
                  : "text-zinc-500 hover:text-zinc-900"
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="bg- pt-5 grow flex flex-col">
        {activeTab === "specifications" && (
          <SpecificationsTable data={product.specifications} />
        )}
        {activeTab === "warranty" && (
          <WarrantyDetails data={product.warrantyAndSupport} />
        )}
        {activeTab === "videos" && (
          <ProductVideos data={product.videos} />
        )}
      </div>
    </div>
  );
};
