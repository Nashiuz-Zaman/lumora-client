"use client";

import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";
import { TrashcanIcon } from "@/shared/ui/icons/TrashcanIcon";
import Link from "next/link";

export const DashboardCollectionCard = ({
  title,
  onDelete,
  noDeleteBtn = false,
  href = "/",
  className = "",
  count,
}: {
  title: string;
  onDelete?: () => void;
  noDeleteBtn?: boolean;
  href: string;
  className?: string;
  count?: number;
}) => (
  <Link href={href}>
    <div
      className={`p-4 border border-zinc-200 rounded-md bg-white inline-block w-full hover:bg-primary transition-colors hover:text-zinc-50 hover:border-primary group ${className}`}
    >
      <div className="flex items-start justify-between">
        <p className="font-semibold text-lg">{title}</p>
        {!noDeleteBtn && (
          <ButtonBtn noPadding={true}
            type="button"
            className="text-red-600"
            title="Delete Collection"
            onClick={onDelete}
          >
            <TrashcanIcon />
          </ButtonBtn>
        )}
      </div>

      {typeof count === "number" && (
        <p className="mt-2 text-sm text-zinc-500 transition-colors group-hover:text-zinc-50">
          {count} {count === 1 ? "product" : "products"}
        </p>
      )}
    </div>
  </Link>
);
