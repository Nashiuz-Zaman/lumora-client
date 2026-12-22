"use client";

import Image from "next/image";
import { Slider } from "@/shared/ui/Slider";
import { heroSlides } from "../../model/hero-slides";

export const HeroSlider = () => {
  return (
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
  );
};
