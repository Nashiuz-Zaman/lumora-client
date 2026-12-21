import { ReactNode } from "react";
import { Header, HeaderClientWrapper } from "./header";
import { Footer } from "./footer";

export const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen relative flex flex-col">
      <HeaderClientWrapper header={<Header />} />

      <main className="flex flex-col grow">{children}</main>

      <Footer />
    </div>
  );
};
