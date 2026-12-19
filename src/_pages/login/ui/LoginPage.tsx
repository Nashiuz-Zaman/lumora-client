"use client";

import { CompanyLogoBtn } from "@/shared/ui/buttons/CompanyLogoBtn";
import { LoginForm } from "@/features/login";

export const LoginPage = () => (
  <div className="flex items-center justify-center p-8">
    <div className="max-w-md w-full">
      <CompanyLogoBtn className="block! lg:hidden! w-max! mx-auto mb-12 text-4xl" />

      <LoginForm />
    </div>
  </div>
);
