"use client";

// Components
import { CartBtn } from "@/shared/ui/buttons/CartBtn";
import { CompanyLogoBtn } from "@/shared/ui/buttons/CompanyLogoBtn";
import { InnerContainer } from "@/shared/ui/containers/InnerContainer";
import { UserMenuWithAvatar } from "@/shared/ui/UserMenuWithAvatar";
import { useAuthMethods } from "@/features/authentication";
import { useAuthState } from "@/features/authentication";
import { useRefState } from "@/shared/lib/hooks/use-ref-state";
import { useCartState } from "@/entities/cart/client";
import { useEffect, useRef } from "react";

export const CustomerHeader = () => {
  const { logout } = useAuthMethods();
  const customerHeaderRef = useRef(null);
  const { user } = useAuthState();
  const { cart } = useCartState();
  const mobileBtnPlaceholdrRef = useRef(null);
  const { setRefs } = useRefState();

  useEffect(() => {
    setRefs((prev) =>
      !prev.customerHeader
        ? { ...prev, customerHeader: customerHeaderRef }
        : prev,
    );

    return () => setRefs((prev) => ({ ...prev, customerHeader: null }));
  }, [setRefs]);

  useEffect(() => {
    setRefs((prev) =>
      !prev.mobileBtnRef
        ? { ...prev, mobileBtnPlaceholder: mobileBtnPlaceholdrRef }
        : prev,
    );

    return () => setRefs((prev) => ({ ...prev, mobileBtnPlaceholder: null }));
  }, [setRefs]);

  return (
    <header
      ref={customerHeaderRef}
      className="h-16 xl:h-28 bg-white border-b border-zinc-200 flex items-center shrink-0"
    >
      <InnerContainer className="flex justify-between items-center">
        {/* Mobile nav button placeholder */}
        <div
          ref={mobileBtnPlaceholdrRef}
          id="mobile-button-portal"
          className="xl:hidden"
        />

        {/* Logo */}
        <CompanyLogoBtn />

        {/* User menu */}
        <div className="flex items-center gap-5">
          {/* shopping cart */}
          <CartBtn itemsQty={cart?.totalItemQty} />

          {user && (
            <UserMenuWithAvatar userData={user} logoutFunction={logout} />
          )}
        </div>
      </InnerContainer>
    </header>
  );
};
