"use client";

import Link from "next/link";
import { useForm, SubmitHandler, FormProvider } from "react-hook-form";
import { useSocialLogin } from "@/features/auth/social-login";
import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";
import { GoogleIcon } from "@/shared/ui/icons/GoogleIcon";
import { InputField } from "@/shared/ui/InputField";
import type { ISignupForm } from "../model/signup.types";
import { useSignup } from "../model/useSignup";

export const SignupForm = () => {
  const { signupUser, isSignupUserLoading } = useSignup();
  const { loginWithGoogle, isSocialLoginLoading } = useSocialLogin();

  const formInstance = useForm<ISignupForm>({
    defaultValues: {
      email: "",
      password: "",
      name: "",
      confirmPassword: "",
    },
  });

  const {
    handleSubmit,
    register,
    watch,
    formState: { errors },
    setError,
  } = formInstance;

  const passwordValue = watch("password");

  const handleFormSubmit: SubmitHandler<ISignupForm> = async (data) => {
    await signupUser({ data, setError });
  };

  return (
    <FormProvider {...formInstance}>
      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="w-full space-y-6"
      >
        {errors.root?.message && (
          <p className="text-red-500 text-center mt-2">{errors.root.message}</p>
        )}

        <h2 className="text-3xl font-bold text-center">Create an Account</h2>

        <InputField
          labelText="Name"
          placeholder="Enter your full name"
          {...register("name", {
            required: "Name is required",
          })}
          error={errors.name?.message}
          inputClassName="rounded-md"
        />

        <InputField
          labelText="Email"
          type="email"
          placeholder="Enter your email"
          {...register("email", {
            required: "Email is required",
          })}
          error={errors.email?.message}
          inputClassName="rounded-md"
        />

        <InputField
          passwordField={true}
          labelText="Password"
          placeholder="Enter your password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          })}
          error={errors.password?.message}
          inputClassName="rounded-md"
        />

        <InputField
          passwordField={true}
          labelText="Confirm Password"
          placeholder="Confirm your password"
          {...register("confirmPassword", {
            required: "Confirm password is required",
            validate: (value) =>
              value === passwordValue || "Passwords do not match",
          })}
          error={errors.confirmPassword?.message}
          inputClassName="rounded-md"
        />

        <ButtonBtn
          type="submit"
          isLoading={isSignupUserLoading}
          className="primary-classes! w-full! rounded-full!"
        >
          Sign Up
        </ButtonBtn>

        <p className="text-center text-sm text-zinc-500">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-purple-600 font-medium">
            Login
          </Link>
        </p>

        <div className="flex items-center justify-center gap-2 text-zinc-400">
          <span>or</span>
        </div>

        <ButtonBtn
          type="button"
          onClick={loginWithGoogle}
          isLoading={isSocialLoginLoading}
          className="flex items-center justify-center gap-2 rounded-full! w-full! white-zinc-classes! font-medium!"
        >
          <GoogleIcon />
          continue with Google
        </ButtonBtn>
      </form>
    </FormProvider>
  );
};
