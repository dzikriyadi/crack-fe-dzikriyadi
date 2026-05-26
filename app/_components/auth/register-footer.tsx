import Link from "next/link";

const registerFooterLinks = [
  "Privacy Policy",
  "Terms of Service",
  "Cookie Policy",
];

export function RegisterFooter() {
  return (
    <footer className="flex w-full max-w-7xl flex-col items-center justify-between gap-4 pb-8 text-[0.7rem] font-bold uppercase tracking-widest text-outline/40 md:flex-row">
      <nav className="flex items-center gap-8" aria-label="Register footer">
        {registerFooterLinks.map((link) => (
          <Link
            className="transition-colors hover:text-primary"
            href="#"
            key={link}
          >
            {link}
          </Link>
        ))}
      </nav>
      <div>© 2024 Eventify Inc.</div>
    </footer>
  );
}
