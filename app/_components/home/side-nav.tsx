import Link from "next/link";
import { navigationItems } from "./data";
import { MaterialIcon } from "./material-icon";

type SideNavProps = {
  menuOpen: boolean;
  onClose: () => void;
};

export function SideNav({ menuOpen, onClose }: SideNavProps) {
  const disabledLabels = new Set([
    "About",
    "Gallery",
    "Portfolio",
    "Partners",
    "Testimonials",
    "News",
  ]);

  return (
    <aside
      className={`fixed left-0 top-0 z-50 flex h-full w-[min(18rem,calc(100vw-2rem))] flex-col gap-6 border-r border-outline-variant bg-surface px-6 py-8 transition-transform duration-300 lg:w-72 lg:translate-x-0 lg:py-12 ${
        menuOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="mb-10 flex items-center justify-between px-4">
        <div>
          <h1 className="font-display text-headline-md font-black tracking-normal text-primary-container">
            KLIKANAN.dkk
          </h1>
          <p className="text-label-md tracking-wider text-on-surface-variant">
            Event Catalog
          </p>
        </div>
        <button
          className="cursor-pointer rounded-full p-2 hover:bg-surface-container lg:hidden"
          onClick={onClose}
          type="button"
        >
          <MaterialIcon>close</MaterialIcon>
          <span className="sr-only">Close menu</span>
        </button>
      </div>

      <nav className="flex flex-col gap-2" aria-label="Primary">
        {navigationItems.map((item) => {
          const isDisabled = disabledLabels.has(item.label);

          return (
            <Link
              key={item.label}
              className={
                item.active
                  ? "flex cursor-pointer items-center gap-4 rounded-xl bg-primary-container px-4 py-3 text-on-primary-container shadow-sm transition-all duration-300 active:scale-[0.98]"
                  : `flex cursor-pointer items-center gap-4 rounded-xl px-4 py-3 transition-all duration-300 hover:translate-x-1 hover:bg-surface-container-highest active:scale-[0.98] ${
                      isDisabled ? "text-slate-300" : "text-on-surface-variant"
                    }`
              }
              href={item.href}
              onClick={onClose}
            >
              <MaterialIcon>{item.icon}</MaterialIcon>
              <span className="font-body text-body-lg font-medium">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
