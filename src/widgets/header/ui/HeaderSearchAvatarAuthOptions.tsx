"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { HeaderProductsSearchbar } from "@/components/shared/HeaderProductsSearchbar";
import { ExpandableSearchPortal } from "@/components/shared/ExpandableSearchPortal";
import { CartBtn } from "@/components/shared/buttons/CartBtn";
import { UserMenuWithoutAvatar } from "@/components/shared/UserMenuWithoutAvatar";
import { UserMenuWithAvatar } from "@/components/shared/UserMenuWithAvatar";
import { SearchbarProductCard } from "@/components/shared/SearchbarProductCard";
import { BREAKPOINTS, useMediaQuery } from "@/shared/lib";
import { useAuthMethods } from "@/hooks/useAuthMethods";
import { useAuthState } from "@/hooks/useAuthState";
import type { ISearchbarResultProduct } from "@/entities/product";
import { useLazySearchInSearchbarQuery } from "@apiSlices/product.api.slice";
import { UserRoles } from "@/entities/user";
import { useCartState } from "@/hooks/useCartState";

export const HeaderSearchAvatarAuthOptions = () => {
  const { logout } = useAuthMethods();
  const { user } = useAuthState();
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
    useLazySearchInSearchbarQuery();

  const results = useMemo(
    () => (!isFetching && isSuccess && data?.data?.products) || [],
    [isFetching, isSuccess, data],
  );

  const renderResult = (
    item: ISearchbarResultProduct,
    _index: number,
    onClick: () => void,
  ): React.ReactNode => (
    <SearchbarProductCard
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
        <HeaderProductsSearchbar<ISearchbarResultProduct>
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
          <ExpandableSearchPortal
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
            <div className="flex gap-5 font-medium">
              <Link className="hover:underline" href="/auth/login">
                Login
              </Link>
              <Link className="hover:underline" href="/auth/signup">
                Sign Up
              </Link>
            </div>
          ) : (
            <>
              {isAdmin && <UserMenuWithoutAvatar logoutFunction={logout} />}
              {isCustomer && user && (
                <UserMenuWithAvatar userData={user} logoutFunction={logout} />
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};
