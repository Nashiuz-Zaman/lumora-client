"use client";

import { useHeaderScrollAnimation } from "../model/useHeaderScrollAnimation";

const HeaderClientWrapper = ({ header }: { header: React.ReactNode }) => {
  useHeaderScrollAnimation();

  return <>{header}</>;
};

export default HeaderClientWrapper;
