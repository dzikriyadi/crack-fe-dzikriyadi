import { EventItem, formatRupiah } from "../../_lib/api";
import { ProductCard } from "./product-card";

type ProductGridProps = {
  events: EventItem[];
  loading: boolean;
};

export function ProductGrid({ events, loading }: ProductGridProps) {
  const items = events.map((event) => ({
    slug: event.slug,
    title: event.title,
    category: event.category.name,
    price: formatRupiah(event.price),
    image: event.thumbnail,
  }));

  if (loading) {
    return <p className="text-sm font-semibold text-outline">Loading events...</p>;
  }

  if (items.length === 0) {
    return (
      <div className="rounded-xl bg-surface-container-lowest p-8 text-center shadow-sm">
        <p className="text-lg font-bold text-on-surface">No events found</p>
        <p className="mt-2 text-sm text-on-surface-variant">
          Try another category or search keyword.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
      {items.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
