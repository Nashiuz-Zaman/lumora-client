"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useForm, Controller } from "react-hook-form";
import { useRouter } from "next/navigation";

import { useModal } from "@/shared/lib/hooks/use-modal";
import { useAuthState } from "@/features/authentication";
import { usePostReviewMutation } from "@/entities/review/client";
// utils
import { showToast } from "@/shared/lib/utils";
import { catchAsyncGeneral } from "@/shared/lib/utils";

// shared
import { StarRatingInput } from "@/shared/ui/StarRatingInput";
import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";
import { ButtonBtnTrans } from "@/shared/ui/buttons/ButtonBtnTrans";
import { TextArea } from "@/shared/ui/TextArea";
import { InputField } from "@/shared/ui/InputField";
import { ErrorMessage } from "@/shared/ui/ErrorMessage";

import { ReviewIcon } from "@/shared/ui/icons/ReviewIcon";
import { BaseModal } from "@/shared/ui/modals/BaseModal";
import type { IWriteReviewInput } from "@/entities/review";

const defaultRating: number = 4;

interface IAddReviewModalProps {
  productId: string;
  refetch: () => void;
}

export const AddReviewModal = ({
  productId,
  refetch,
}: IAddReviewModalProps) => {
  const { user } = useAuthState();
  const router = useRouter();
  const { openModal, closeModal, isModalOpen } = useModal();
  const [buttonContainer, setButtonContainer] = useState<HTMLElement | null>(
    null,
  );

  const [postReview, { isLoading: isPosting }] = usePostReviewMutation();

  const {
    control,
    handleSubmit,
    reset,
    register,
    setError,
    formState: { errors },
  } = useForm<IWriteReviewInput>({
    defaultValues: {
      rating: defaultRating,
      title: "",
      name: "",
      comment: "",
    },
  });

  useEffect(() => {
    const el = document.getElementById("review-button-portal");
    if (el) setButtonContainer(el);
  }, []);

  const onSubmit = catchAsyncGeneral(
    async (args) => {
      const data = args?.data as IWriteReviewInput;

      const reviewData = {
        product: productId,
        rating: data.rating,
        title: data.title,
        name: data.name,
        comment: data.comment,
      };

      const res = await postReview(reviewData).unwrap();
      if (res.success) {
        showToast({ message: res.message });
        closeModal();
        reset();
        refetch();
      }
    },
    {
      handleError: "function",
      onError: (_, __, message) => {
        setError("root", { type: "manual", message });
      },
    },
  );

  const handleOpenModal = () => {
    if (!user?._id) {
      router.push("/auth/login");
      return;
    }
    openModal();
  };

  const writeReviewButton = (
    <ButtonBtn
      onClick={handleOpenModal}
      className="!success-classes !rounded-full mx-auto"
    >
      <ReviewIcon className="text-xl" />
      Write a customer review
    </ButtonBtn>
  );

  return (
    <>
      {buttonContainer && createPortal(writeReviewButton, buttonContainer)}

      {isModalOpen && (
        <BaseModal
          condition={isModalOpen}
          closeFunction={closeModal}
          className="!w-full max-w-[20rem] xs:max-w-[30rem] sm:max-w-[35rem] bg-white rounded-md p-6 shadow-lg"
        >
          <h2 className="text-xl font-bold mb-4">Add a Review</h2>
          {errors.root && <ErrorMessage text={errors.root.message!} />}

          <form
            onSubmit={handleSubmit((data) => onSubmit({ data }))}
            className="space-y-4"
          >
            {/* Rating */}
            <div>
              <label className="block text-sm font-medium mb-1">Rating</label>
              <Controller
                name="rating"
                control={control}
                render={({ field }) => (
                  <StarRatingInput
                    value={field.value!}
                    onChange={field.onChange}
                  />
                )}
              />
            </div>

            {/* Title */}
            <InputField
              labelText="Review Title"
              placeholder="Enter a headline for your review"
              {...register("title", { required: "Title is required" })}
            />

            {/* Name */}
            <InputField
              labelText="Your Name"
              placeholder="Enter your name"
              {...register("name", { required: "Name is required" })}
            />

            {/* Comment */}
            <TextArea
              labelText="Comment"
              placeholder="Write your review here..."
              {...register("comment", { required: "Comment is required" })}
            />

            <div className="flex justify-end gap-4 pt-2">
              <ButtonBtnTrans onClick={closeModal}>Cancel</ButtonBtnTrans>
              <ButtonBtn className="success-classes!" isLoading={isPosting}>
                Submit
              </ButtonBtn>
            </div>
          </form>
        </BaseModal>
      )}
    </>
  );
};
