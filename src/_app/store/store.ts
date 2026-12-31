import { configureStore } from "@reduxjs/toolkit";
import { baseApiSlice } from "@/shared/api/baseApi";
import backdropReducer from "./model/backdropSlice";
import { categoryReducer, type ICategoryTreeItem } from "@/entities/category";
import { productQuickViewReducer } from "@/features/product-quick-view";
import { returnRequestReducer } from "@/entities/return-request";
import { analyticsReducer } from "@/features/view-admin-analytics";

export const makeStore = (preloadedCategories?: ICategoryTreeItem[]) =>
  configureStore({
    reducer: {
      backdrop: backdropReducer,
      productQuickView: productQuickViewReducer,
      categories: categoryReducer,
      returnRequest: returnRequestReducer,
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
