import { configureStore } from "@reduxjs/toolkit";
import backdropReducer from "@/libs/redux/features/backdrop/backdropSlice";
import productQuickViewReducer from "@/libs/redux/features/productQuickView/productQuickViewSlice";
import { baseApiSlice } from "@/libs/redux/apiSlices/base.api.slice";
import categoriesReducer from "@/libs/redux/features/categories/categoriesSlice";
import type { ICategoryTreeItem } from "@/entities/category";
import returnRequestReducer from "@/libs/redux/features/returnRequest/returnRequest";
import customerReducer from "@/libs/redux/features/customer/customerSlice";
import analyticsReducer from "@/libs/redux/features/analytics/analyticsSlice";

export const makeStore = (preloadedCategories?: ICategoryTreeItem[]) =>
  configureStore({
    reducer: {
      backdrop: backdropReducer,
      productQuickView: productQuickViewReducer,
      categories: categoriesReducer,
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
