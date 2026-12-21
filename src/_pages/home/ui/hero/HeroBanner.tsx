import { HeroCopy } from "./HeroCopy";
import { HeroSlider } from "./HeroSlider";

export const HeroBanner = () => {
  return (
    <section className="w-full lg:h-120 xl:h-168 grid grid-cols-1 lg:grid-cols-[1.8fr_4fr] gap-2 max-w-[1920px] mx-auto">
      <div className="lg:h-full py-10 md:py-12 lg:py-0 grid place-content-center padded">
        <HeroCopy />
      </div>

      <HeroSlider />
    </section>
  );
};
