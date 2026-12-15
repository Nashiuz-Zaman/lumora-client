import { MegaMenu } from "./MegaMenu";
import { TMegaMenuItem } from "../model/types";
import { NoData } from "@/shared/ui/NoData";
import { fetchMegaMenuData } from "@/widgets/header/index.server";
import { MobileMegaMenu } from "./MobileMegaMenu";

const MegaMenuServerWrapper = async () => {
  const result = await fetchMegaMenuData();

  if ("isError" in result || !result) {
    return (
      <NoData
        text="Error in Megamenu data fetch"
        className="text-center mx-auto py-10"
      />
    );
  }

  if (!result.data) return "";

  return (
    <>
      <MobileMegaMenu categories={result.data as TMegaMenuItem[]} />
      <MegaMenu categories={result.data as TMegaMenuItem[]} />
    </>
  );
};

export default MegaMenuServerWrapper;
