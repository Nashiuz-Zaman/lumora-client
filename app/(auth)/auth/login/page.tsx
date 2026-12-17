import { Metadata } from "next";
import { LoginPage as LoginPageView } from "@/_pages/login";

export const metadata: Metadata = {
  title: "Login | Lumora",
};

export default function LoginPage() {
  return <LoginPageView />;
}
