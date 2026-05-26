import { dockItems } from "./data";
import { MaterialIcon } from "./material-icon";

export function FloatingDock() {
  return (
    <div className="fixed bottom-6 left-1/2 z-40 w-[90%] max-w-md -translate-x-1/2 lg:bottom-10">
      <div className="glass-nav flex items-center justify-around rounded-full border border-white/20 px-4 py-3 shadow-2xl sm:gap-10 sm:px-8 sm:py-4">
        {dockItems.map((item) => (
          <button
            key={item.label}
            className={
              item.active
                ? "flex flex-col items-center gap-1 text-primary"
                : "flex flex-col items-center gap-1 text-on-surface-variant transition-colors hover:text-primary"
            }
          >
            <MaterialIcon
              className="text-xl sm:text-2xl"
              filled={item.active}
            >
              {item.icon}
            </MaterialIcon>
            <span className="text-[8px] font-bold uppercase tracking-widest sm:text-[10px]">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
