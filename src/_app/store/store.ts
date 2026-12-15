import { configureStore } from "@reduxjs/toolkit";
import { baseApiSlice } from "@/shared/api/baseApi";
import backdropReducer from "./model/backdropSlice";
import { categoryReducer, type ICategoryTreeItem } from "@/entities/category";
import { productQuickViewReducer } from "@/features/add-product-to-cart";
import { returnRequestReducer } from "@/features/manage-return-requests";
import { customerReducer } from "@/features/manage-customer-account";
import { analyticsReducer } from "@/features/view-admin-analytics";

export const makeStore = (preloadedCategories?: ICategoryTreeItem[]) =>
  configureStore({
    reducer: {
      backdrop: backdropReducer,
      productQuickView: productQuickViewReducer,
      categories: categoryReducer,
      returnRequest: returnRequestReducer,
      customer: customerReducer,
      analytics: analyticsReducer,
      [baseApiSlice.reducerPath]: baseApiSlice.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(baseApiSlice.middleware),
    preloadedState: preloadedCategories
      ? {
          categories: {
            categoryTree: preloadedCategories,
          },
        }
      : undefined,
  });

export type AppStore = ReturnType<typeof makeStore>;
export type TRootState = ReturnType<AppStore["getState"]>;
export type TAppDispatch = AppStore["dispatch"];
