"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";
import { api, AuthUser, setSession } from "../../_lib/api";
import { LoginField } from "./login-field";

type LoginResponse = {
  user: AuthUser;
  accessToken: string;
};

export function LoginCard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(event.currentTarget);

    try {
      const data = await api<LoginResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
        }),
      });
      setSession(data.accessToken, data.user);
      const redirect = searchParams.get("redirect");
      router.push(data.user.role === "ADMIN" ? "/dashboard" : redirect ?? "/user-dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="w-full max-w-md">
      <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-10 shadow-[0px_32px_64px_-12px_rgba(27,27,27,0.04)]">
        <div className="mb-10 text-center">
          <h1 className="mb-2 font-headline text-[2rem] font-bold tracking-tight text-on-surface">
            Welcome Back
          </h1>
          <p className="text-sm text-on-surface-variant/70">
            Please enter your details to sign in.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <LoginField
            id="email"
            label="Email Address"
            placeholder="name@company.com"
            type="email"
          />

          <div className="space-y-2">
            <label
              className="px-1 text-[0.75rem] font-bold uppercase tracking-widest text-on-surface-variant/80"
              htmlFor="password"
            >
              Password
            </label>
            <input
              className="h-14 w-full rounded-lg border-none bg-surface-container-high px-5 text-on-surface outline-none transition-all duration-300 placeholder:text-outline/50 focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary"
              id="password"
              name="password"
              placeholder="********"
              type="password"
            />
          </div>

          {error ? <p className="text-sm font-semibold text-error">{error}</p> : null}

          <button
            className="signature-gradient mt-4 h-14 w-full rounded-full text-lg font-bold text-on-primary shadow-lg shadow-primary-container/20 transition-all duration-300 active:scale-[0.98] disabled:opacity-60"
            disabled={loading}
            type="submit"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="mt-10 border-t border-surface-container-high pt-8 text-center">
          <p className="text-sm text-on-surface-variant">
            Don&apos;t have an account?
            <Link className="ml-1 font-bold text-primary hover:underline" href="/register">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
