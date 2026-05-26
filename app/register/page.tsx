import type { Metadata } from "next";
import { RegisterPage } from "../_components/auth/register-page";

export const metadata: Metadata = {
  title: "Register | Klikanan",
  description: "Create a Klikanan account.",
};

export default function Page() {
  return <RegisterPage />;
}
