import Link from "next/link";
import { Suspense } from "react";
import { AuthFooter } from "./auth-footer";
import { LoginCard } from "./login-card";

export function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container">
      <main className="flex min-h-screen items-center justify-center px-6 pb-12 pt-6">
        <div className="w-full">
          <div className="mx-auto mb-8 flex max-w-md items-center justify-between">
            <Link
              className="font-display text-xl font-black tracking-normal text-primary-container"
              href="/"
            >
              KLIKANAN.dkk
            </Link>
            <Link
              className="text-sm font-semibold text-on-surface-variant transition-colors hover:text-primary"
              href="/"
            >
              Back to Home
            </Link>
          </div>
          <div className="flex justify-center">
            <Suspense fallback={null}>
              <LoginCard />
            </Suspense>
          </div>
        </div>
      </main>
      <AuthFooter />
    </div>
  );
}
