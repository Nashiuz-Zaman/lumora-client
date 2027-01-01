import type { IApiResponse } from "@/shared/api";
import { baseApiSlice } from "@/shared/api";

// ----------
// API Slice
// ----------
export const logoutApiSlice = baseApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    logout: builder.mutation<IApiResponse, void>({
      query: () => ({
        url: "/auth/logout",
        method: "GET",
      }),
      invalidatesTags: ["User", "Cart"],
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;

          // Clear all RTK Query cache
          dispatch(logoutApiSlice.util.resetApiState());
        } catch (err) {
          console.error("Logout request failed:", err);
        }
      },
    }),
  }),
  overrideExisting: "throw",
});

// ----------
// Hooks
// ----------
export const { useLogoutMutation } = logoutApiSlice;
