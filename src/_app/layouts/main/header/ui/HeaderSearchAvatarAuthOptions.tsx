"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CartBtn } from "@/shared/ui/buttons/CartBtn";
import { ProductSearchSuggestionCard } from "./ProductSearchSuggestionCard";
import { BREAKPOINTS, useMediaQuery } from "@/shared/lib";
import { ExpandableProductSearch } from "./ExpandableProductSearch";
import { ProductSearchbar } from "./ProductSearchbar";
import { UserMenuWithoutAvatar } from "./UserMenuWithoutAvatar";
import { UserMenuWithAvatar } from "./UserMenuWithAvatar";
import { useAuthUserState } from "@/entities/user";
import type { ISearchbarResultProduct } from "@/entities/product";
import { useLazySearchProductSuggestionsQuery } from "../api/search-product-suggestions";
import { UserRoles } from "@/entities/user";
import { useCartState } from "@/entities/cart";

export const HeaderSearchAvatarAuthOptions = () => {
  const { user } = useAuthUserState();
  const { cart } = useCartState();
  const isMinSm = useMediaQuery(BREAKPOINTS.min["sm"]!);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTimeout(() => setMounted(true), 0);
  }, []);

  // 1. Auth & Role Logic
  const { isAdmin, isCustomer, isAuthenticated } = useMemo(() => {
    const roleName = user?.role?.name;
    const admin =
      roleName === UserRoles.admin || roleName === UserRoles.superAdmin;

    return {
      isAdmin: admin,
      isCustomer: roleName === UserRoles.customer && !admin,
      isAuthenticated: !!user && !!user._id,
    };
  }, [user]);

  // 2. Search Logic
  const [triggerSearch, { data, isFetching, isSuccess }] =
    useLazySearchProductSuggestionsQuery();

  const results = useMemo(
    () => (!isFetching && isSuccess && data?.data?.products) || [],
    [isFetching, isSuccess, data],
  );

  const renderResult = (
    item: ISearchbarResultProduct,
    _index: number,
    onClick: () => void,
  ): React.ReactNode => (
    <ProductSearchSuggestionCard
      onClick={onClick}
      title={item.title}
      slug={item?.slug}
      src={item.defaultImage}
    />
  );

  return (
    <>
      {/* Desktop search bar */}
      {mounted && isMinSm && (
        <ProductSearchbar<ISearchbarResultProduct>
          results={results}
          renderResult={renderResult}
          showIcon
          trigger={triggerSearch}
          className="border-zinc-100!"
          modalClassName="productSearchbarModal"
        />
      )}

      <div className="ml-auto flex items-center gap-4">
        {/* Mobile expandable search */}
        {mounted && isMinSm === false && (
          <ExpandableProductSearch
            portalTargetId="header-search-mobile-screen"
            buttonClasses="text-xl"
            horizontalAccordionClasses="mb-5 xl:pb-6"
            results={results}
            renderResult={renderResult}
            trigger={triggerSearch}
            searchbarClasses="border-zinc-200"
            modalClassName="productSearchbarModal"
          />
        )}

        <div className="flex items-center gap-5">
          {/* Cart always on the left */}
          <CartBtn itemsQty={cart?.totalItemQty || 0} />

          {/* Auth / User menu */}
          {!isAuthenticated ? (
            <div className="flex items-center gap-5 font-medium">
              <Link className="hover:underline" href="/auth/login">
                Login
              </Link>
              <Link className="hover:underline" href="/auth/signup">
                Sign Up
              </Link>
            </div>
          ) : (
            <>
              {isAdmin && <UserMenuWithoutAvatar />}
              {isCustomer && user && (
                <UserMenuWithAvatar userData={user} />
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};
