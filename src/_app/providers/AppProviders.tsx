import React from "react";
import { ToastContainer, Zoom } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Backdrop } from "@/shared/ui/Backdrop";
import { BackdropProvider } from "@/shared/lib/backdrop";
import { DemoNoticeModal } from "@/shared/ui/modals/DemoNoticeModal";
import { ProductQuickViewModal } from "@/features/product-quick-view";
import type { ICategoryTreeItem } from "@/entities/category";
import { ReduxProvider } from "./ReduxProvider";
import { AuthUserProvider } from "./authUserProvider";
import { CartStateProvider } from "./CartStateProvider";
import { RefsProvider } from "@/shared/lib/refs";

interface AppProvidersProps {
  children: React.ReactNode;
  categoryTree: ICategoryTreeItem[];
}

export function AppProviders({ children, categoryTree }: AppProvidersProps) {
  return (
    <ReduxProvider initialCategoryTree={categoryTree}>
      <AuthUserProvider>
        <CartStateProvider>
          <RefsProvider>
            <BackdropProvider>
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
            </BackdropProvider>
          </RefsProvider>
        </CartStateProvider>
      </AuthUserProvider>
    </ReduxProvider>
  );
}
