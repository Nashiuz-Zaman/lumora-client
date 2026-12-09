import { ReactNode } from "react";
import Footer from "@layout-specific/main/Footer/Footer";
import { Header, HeaderClientWrapper } from "@/widgets/header";

const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen relative flex flex-col">
      <HeaderClientWrapper header={<Header />} />

      <main className="flex flex-col grow">{children}</main>

      <Footer />
    </div>
  );
};

export default MainLayout;
