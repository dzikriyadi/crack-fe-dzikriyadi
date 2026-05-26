type CategoryTabsProps = {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
};

export function CategoryTabs({
  categories,
  selectedCategory,
  onCategoryChange,
}: CategoryTabsProps) {
  return (
    <section className="hide-scrollbar -mx-4 mb-12 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <div className="flex gap-3 pb-2 sm:gap-4">
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              className={
                isActive
                  ? "shrink-0 rounded-full bg-primary-container px-6 py-2.5 text-sm font-bold text-on-primary-container shadow-sm transition-all sm:px-8 sm:py-3"
                  : "shrink-0 rounded-full bg-surface-container-high px-6 py-2.5 text-sm font-medium text-on-surface-variant transition-all hover:bg-surface-container-highest sm:px-8 sm:py-3"
              }
              key={category}
              onClick={() => onCategoryChange(category)}
              type="button"
            >
              {category}
            </button>
          );
        })}
      </div>
    </section>
  );
}
