"use client";

import { ReactNode } from "react";
import { useParams, usePathname } from "next/navigation";
import { usePortalTarget } from "@/shared/lib";
import { AddToProductCollectionModal } from "@/features/manage-product-collections";

// Shared components
import { TopPanel } from "@/features/view-admin-analytics";
import { LinkBtn } from "@/shared/ui/buttons/LinkBtn";

export const AdminProductsLayoutMain = ({
  children,
}: {
  children: ReactNode;
}) => {
  const { ref, target } = usePortalTarget();
  const params = useParams<{ slug?: string }>();
  const path = usePathname();
  const slug = params?.slug;

  const productCollectionPageRegex =
    /^\/admin\/products\/product-collection\/[^\/]+$/;

  return (
    <div className="h-full flex flex-col">
      {/* Reusable top panel */}
      <TopPanel
        actions={
          <>
            {path !== "/admin/products/create" && (
              <LinkBtn
                href="/admin/products/create"
                className="primary-classes! py-2! px-5! rounded-full!"
              >
                +<span>New Product</span>
              </LinkBtn>
            )}

            {productCollectionPageRegex.test(path) && <div ref={ref}></div>}
          </>
        }
      />

      {/* Collection modal */}
      {slug && <AddToProductCollectionModal target={target} slug={slug} />}

      {/* Main content */}
      <div className="grow flex flex-col overflow-y-auto">{children}</div>
    </div>
  );
};
