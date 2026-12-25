"use client";

import Link from "next/link";
import Image from "next/image";

interface IProductSearchSuggestionCardProps {
  title: string;
  slug: string;
  src: string;
  onClick?: () => void;
}

export const ProductSearchSuggestionCard = ({
  title,
  slug,
  src,

  onClick = () => {},
}: IProductSearchSuggestionCardProps) => {
  return (
    <Link
      onClick={onClick}
      href={`/products/${slug}`}
      className="flex items-center gap-3 px-3 py-2.5 hover:bg-zinc-100 transition-colors cursor-pointer"
    >
      <div className="shrink-0 w-12 h-12 relative">
        <Image
          src={src}
          alt={title}
          width={100}
          height={100}
          className="object-contain w-full h-full rounded"
        />
      </div>

      <p className="text-sm line-clamp-2 text-zinc-500">{title}</p>
    </Link>
  );
};
