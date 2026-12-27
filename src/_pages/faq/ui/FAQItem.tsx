"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CaretDownIcon } from "./CaretDownIcon";
import type { IFAQ } from "../model/types";

gsap.registerPlugin(useGSAP);

interface IFAQItemProps {
  faq: IFAQ;
}

export const FAQItem = ({ faq }: IFAQItemProps) => {
  const [open, setOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const contentId = useId();

  useGSAP(() => {
    if (!contentRef.current) return;

    gsap.to(contentRef.current, {
      height: open ? "auto" : 0,
      opacity: open ? 1 : 0,
      duration: 0.3,
      ease: "power3.inOut",
    });
  }, [open]);

  return (
    <div className="px-6 py-5 transition-all border-b border-zinc-100 last:border-none">
      <button
        type="button"
        className="flex w-full items-center justify-between cursor-pointer text-left"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((prev) => !prev)}
      >
        <h3 className="text-base md:text-lg font-medium">{faq.question}</h3>

        <CaretDownIcon
          aria-hidden="true"
          className={`text-zinc-500 text-lg transition-transform duration-200 ${
            open ? "-rotate-180" : ""
          }`}
        />
      </button>

      <div
        id={contentId}
        ref={contentRef}
        className="overflow-hidden h-0 opacity-0"
        aria-hidden={!open}
      >
        <p className="mt-3 text-zinc-600 text-sm md:text-base leading-relaxed">
          {faq.answer.map((part, index) =>
            part.type === "text" ? (
              part.text
            ) : (
              <Link
                key={`${part.href}-${index}`}
                href={part.href}
                className="text-primary underline font-medium"
              >
                {part.label}
              </Link>
            )
          )}
        </p>
      </div>
    </div>
  );
};
