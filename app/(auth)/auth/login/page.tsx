import { Metadata } from "next";
import { LoginPageMain } from "@/features/authentication";

export const metadata: Metadata = {
  title: "Login | Lumora",
};

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center p-8">
      <LoginPageMain />
    </div>
  );
}
