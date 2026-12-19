"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Drawer from "@/shared/ui/Drawer";
import { CustomerSideNavbar } from "./CustomerSideNavbar";
import { MenuBtn } from "@/shared/ui/buttons/MenuBtn";
import { useClickOutside } from "@/shared/lib";
import { useDrawer } from "@/shared/lib";
import { useRefState } from "@/shared/lib/hooks/use-ref-state";
import { CloseBtn } from "@/shared/ui/buttons/CloseBtn";

export const MobileCustomerSideNavbar = () => {
  const { openDrawer, closeDrawer, showDrawer } = useDrawer();
  const { refs } = useRefState();
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(
    null,
  );

  useEffect(() => {
    if (refs?.mobileBtnPlaceholder?.current)
      setPortalContainer(refs?.mobileBtnPlaceholder?.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refs?.mobileBtnPlaceholder?.current]);

  // this is for only mobile nav
  useClickOutside(showDrawer, (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest(".nav-link")) {
      closeDrawer();
    }
  });

  return (
    <>
      <Drawer
        animationDuration={300}
        show={showDrawer}
        attachedToViewPort={false}
        className="h-full w-full xs:w-max z-1000 shadow-2xl"
      >
        <CustomerSideNavbar className="w-full" />
      </Drawer>

      {/* Portal-rendered mobile menu button */}
      {portalContainer &&
        createPortal(
          <>
            {showDrawer && <CloseBtn onClick={closeDrawer} />}
            {!showDrawer && <MenuBtn onClick={openDrawer} />}
          </>,
          portalContainer,
        )}
    </>
  );
};

export default MobileCustomerSideNavbar;
