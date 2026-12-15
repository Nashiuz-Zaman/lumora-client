"use client";

import Image from "next/image";
import { Slider } from "@/shared/ui/Slider";
import { TopBannerIntro } from "./TopBannerIntro";
import { Suspense } from "react";
import { heroSlides } from "../model/heroSlides";

export const IntroBanner = () => {
  return (
    <section className="w-full lg:h-120 xl:h-168 grid grid-cols-1 lg:grid-cols-[1.8fr_4fr] gap-2 max-w-[1920px] mx-auto">
      {/* Original top banner intro */}
      <div className="lg:h-full py-10 md:py-12 lg:py-0 grid place-content-center padded">
        <TopBannerIntro />
      </div>

      <Suspense>
        <Slider
          data={[...heroSlides]}
          slideSwitcher={true}
          autoPlayInterval={4000}
          renderItem={(src: string) => (
            <div className="w-full h-88 overflow-hidden lg:h-full">
              <Image
                src={src}
                alt="Slide"
                width={1500}
                height={680}
                loading="lazy"
                className="object-cover w-full h-full"
              />
            </div>
          )}
        />
      </Suspense>
    </section>
  );
};

export default IntroBanner;
