"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { api, AuthUser, setSession } from "../../_lib/api";
import { RegisterField } from "./register-field";

type RegisterResponse = {
  user: AuthUser;
  accessToken: string;
};

export function RegisterCard() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") ?? "");
    const confirmPassword = String(form.get("confirm-password") ?? "");
    if (password !== confirmPassword) {
      setError("Password confirmation does not match");
      return;
    }

    setLoading(true);
    try {
      const data = await api<RegisterResponse>("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          fullName: form.get("full-name"),
          email: form.get("email"),
          phone: form.get("phone-number"),
          password,
        }),
      });
      setSession(data.accessToken, data.user);
      router.push("/user-dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Register failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="w-full max-w-[480px] rounded-xl bg-surface-container-lowest p-8 shadow-[0_32px_64px_rgba(27,27,27,0.04)] md:p-12">
      <div className="mb-10">
        <h1 className="mb-2 font-headline text-[2.5rem] font-extrabold leading-tight tracking-tight text-on-background">
          Create Account
        </h1>
        <p className="leading-relaxed text-on-surface-variant">
          Join Klikanan.dkk and manage your class or event tickets.
        </p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <RegisterField id="full-name" label="Full Name" placeholder="Jane Doe" type="text" />
        <RegisterField id="email" label="Email Address" placeholder="jane@example.com" type="email" />
        <RegisterField id="phone-number" label="Phone Number" placeholder="0812 0000 0000" type="tel" />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <RegisterField id="password" label="Password" placeholder="********" type="password" />
          <RegisterField id="confirm-password" label="Confirm" placeholder="********" type="password" />
        </div>

        {error ? <p className="text-sm font-semibold text-error">{error}</p> : null}

        <button
          className="signature-gradient w-full rounded-full py-4 font-bold text-white shadow-[0_12px_24px_rgba(64,193,233,0.25)] transition-all duration-300 active:scale-95 disabled:opacity-60"
          disabled={loading}
          type="submit"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>
      </form>

      <div className="mt-10 text-center">
        <p className="text-sm text-on-surface-variant">
          Already have an account?
          <Link className="ml-1 font-bold text-primary-container transition-colors hover:text-primary" href="/login">
            Log in
          </Link>
        </p>
      </div>
    </section>
  );
}
