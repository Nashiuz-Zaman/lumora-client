"use client";

import Link from "next/link";
import { useForm, SubmitHandler, FormProvider } from "react-hook-form";
import { useSocialLogin } from "@/features/auth/social-login";
import { ButtonBtn } from "@/shared/ui/buttons/ButtonBtn";
import { GoogleIcon } from "@/shared/ui/icons/GoogleIcon";
import { InputField } from "@/shared/ui/InputField";
import type { ILoginForm } from "../model/login.types";
import { useLogin } from "../model/useLogin";

export const LoginForm = () => {
  const { localLogin, isLocalLoginLoading } = useLogin();
  const { loginWithGoogle, isSocialLoginLoading } = useSocialLogin();

  const formInstance = useForm<ILoginForm>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const {
    handleSubmit,
    register,
    formState: { errors },
    setError,
  } = formInstance;

  const handleFormSubmit: SubmitHandler<ILoginForm> = async (data) => {
    await localLogin({ data, setError });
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

        <h2 className="text-3xl font-bold text-center">Login</h2>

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

        <ButtonBtn
          type="submit"
          isLoading={isLocalLoginLoading}
          className="primary-classes! w-full! rounded-full!"
        >
          Login
        </ButtonBtn>

        <p className="text-center text-sm text-zinc-500">
          Don&apos;t have an account?{" "}
          <Link href="/auth/signup" className="text-purple-600 font-medium">
            Create one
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
