import Image from "next/image";
import Link from "next/link";

export type Product = {
  slug?: string;
  title: string;
  category: string;
  originalPrice?: string;
  price: string;
  discount?: string;
  image: string;
};

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      className="group block overflow-hidden rounded-xl bg-surface-container-lowest shadow-[0_4px_24px_rgba(0,0,0,0.02)] transition-all duration-500 hover:shadow-[0_24px_48px_rgba(0,0,0,0.06)]"
      href={product.slug ? `/events/${product.slug}` : "#"}
    >
      <div className="relative h-56 overflow-hidden sm:h-64">
        <Image
          alt={product.title}
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          src={product.image}
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-primary shadow-sm backdrop-blur">
          {product.category}
        </span>
        {product.discount ? (
          <div className="absolute right-4 top-4 rounded-lg bg-error px-2 py-1 text-[11px] font-bold text-white">
            {product.discount}
          </div>
        ) : null}
      </div>

      <div className="p-6">
        <h4 className="mb-2 line-clamp-1 text-body-lg font-bold text-on-surface transition-colors group-hover:text-primary">
          {product.title}
        </h4>
        <div className="flex flex-col gap-1">
          <span
            className={`text-xs text-outline ${
              product.originalPrice ? "line-through" : ""
            }`}
          >
            {product.originalPrice ?? "\u00a0"}
          </span>
          <span className="text-xl font-black text-primary-container">
            {product.price}
          </span>
        </div>
      </div>
    </Link>
  );
}
