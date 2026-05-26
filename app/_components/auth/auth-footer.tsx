import Link from "next/link";

const footerLinks = [
  "Privacy Policy",
  "Terms of Service",
  "Contact Support",
  "About Us",
];

export function AuthFooter() {
  return (
    <footer className="mt-auto w-full bg-slate-50 dark:bg-slate-50">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-8 py-12 md:flex-row">
        <div className="text-xs uppercase tracking-widest text-slate-500">
          © 2026 KLIKANAN.dkk. All rights reserved.
        </div>
        <nav
          className="flex flex-wrap justify-center gap-8"
          aria-label="Footer"
        >
          {footerLinks.map((link) => (
            <Link
              key={link}
              className="text-xs uppercase tracking-widest text-slate-400 opacity-80 transition-colors hover:text-sky-500 hover:opacity-100 dark:text-slate-600"
              href="#"
            >
              {link}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
