import React from "react";
import { ToastContainer, Zoom } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Backdrop } from "@/shared/ui/Backdrop";
import { DemoNoticeModal } from "@/shared/ui/modals/DemoNoticeModal";
import { ProductQuickViewModal } from "@/features/add-product-to-cart";
import type { ICategoryTreeItem } from "@/entities/category";
import { ReduxProvider } from "./ReduxProvider";
import { AuthStateProvider } from "./AuthStateProvider";
import { CartStateProvider } from "./CartStateProvider";
import { RefsProvider } from "./RefProvider";

interface AppProvidersProps {
  children: React.ReactNode;
  categoryTree: ICategoryTreeItem[];
}

export function AppProviders({ children, categoryTree }: AppProvidersProps) {
  return (
    <ReduxProvider initialCategoryTree={categoryTree}>
      <AuthStateProvider>
        <CartStateProvider>
          <RefsProvider>
            <ToastContainer
              position="top-center"
              autoClose={2000}
              transition={Zoom}
              hideProgressBar
              newestOnTop
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
            />

            <Backdrop />
            <DemoNoticeModal />
            <ProductQuickViewModal />

            {children}
          </RefsProvider>
        </CartStateProvider>
      </AuthStateProvider>
    </ReduxProvider>
  );
}
