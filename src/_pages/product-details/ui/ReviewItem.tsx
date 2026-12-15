"use client";

import { useState } from "react";
import Image from "next/image";
import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";
import { RatingStars } from "@/shared/ui/RatingStars";
import { ThumbIconFilledIcon } from "@/shared/ui/icons/ThumbIconFilledIcon";

import { useAuthState } from "@/features/authentication";
import { useMarkReviewHelpfulMutation } from "@/entities/review/client";

import { showToast } from "@/shared/lib/utils";
import { catchAsyncGeneral } from "@/shared/lib/utils";
import { generateAvatar } from "@/shared/lib/utils";
import { formatDateTime } from "@/shared/lib/utils";
import { useRouter } from "next/navigation";
import type { IReview } from "@/entities/review";
import type { IUser } from "@/entities/user";

interface IReviewItemProps {
  review: IReview;
}

export const ReviewItem = ({ review }: IReviewItemProps) => {
  const router = useRouter();
  const { user, isCustomer } = useAuthState();
  const [helpfulBy, setHelpfulBy] = useState<string[]>(review.helpfulBy ?? []);
  const [markHelpful] = useMarkReviewHelpfulMutation();
  const alreadyMarked = user?._id ? helpfulBy.includes(user._id) : false;

  const handleHelpfulClick = catchAsyncGeneral(async () => {
    if (!user?._id) {
      router.push("/auth/login");
      return;
    }

    if (!isCustomer || alreadyMarked) return;

    setHelpfulBy((prev) => [...prev, user._id as string]);

    if (!review._id) return;

    const res = await markHelpful(review._id).unwrap();
    if (res.success) showToast({ message: res.message });
  });

  return (
    <div className="p-4 sm:p-6 bg-zinc-50 rounded-md shadow-sm">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-5">
        <Image
          src={(review.user as IUser).image || generateAvatar(review.name)}
          width={200}
          height={200}
          alt="user profile image"
          className="rounded-full aspect-square w-12 sm:w-14 flex-shrink-0"
        />
        <p className="font-semibold text-base sm:text-lg">
          {review.name || "Guest"}
        </p>

        <p className="mt-1 sm:mt-0 sm:ml-auto text-zinc-500 text-sm sm:text-base">
          {helpfulBy.length} {helpfulBy.length === 1 ? "person" : "people"}{" "}
          found this helpful
        </p>
      </div>

      <RatingStars rating={review.rating} className="!gap-1 mb-4" />

      {review.title && (
        <h3 className="font-semibold text-base sm:text-lg mb-2">
          {review.title}
        </h3>
      )}

      <p className="mb-4 text-sm sm:text-base">{review.comment}</p>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <small className="text-zinc-500 text-xs sm:text-sm">
          {formatDateTime(review.createdAt!, false)}
        </small>

        <ButtonBtn
          onClick={handleHelpfulClick}
          className={`!py-2 !px-4 whitespace-nowrap ${
            alreadyMarked ? "success-classes" : "hover:success-classes"
          }`}
          title={alreadyMarked ? "You found this helpful" : "Mark as helpful"}
          disabled={!isCustomer || alreadyMarked || !review._id}
        >
          <ThumbIconFilledIcon /> Helpful
        </ButtonBtn>
      </div>
    </div>
  );
};


