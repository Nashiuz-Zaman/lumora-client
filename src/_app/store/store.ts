import { configureStore } from "@reduxjs/toolkit";
import { baseApiSlice } from "@/shared/api/baseApi";
import { categoryReducer, type ICategoryTreeItem } from "@/entities/category";
import { productQuickViewReducer } from "@/features/product-quick-view";

export const makeStore = (preloadedCategories?: ICategoryTreeItem[]) =>
  configureStore({
    reducer: {
      productQuickView: productQuickViewReducer,
      categories: categoryReducer,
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
