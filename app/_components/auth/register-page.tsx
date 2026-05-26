import { RegisterCard } from "./register-card";
import { RegisterFooter } from "./register-footer";

export function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between bg-surface p-6 text-on-surface selection:bg-secondary-container">
      <main className="flex w-full flex-1 items-center justify-center py-12">
        <RegisterCard />
      </main>

      <RegisterFooter />
    </div>
  );
}
