import Link from "next/link";
import type { Product } from "@/lib/mock-data";

const PRICE_FORMATTER = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
});

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const primaryImageUrl = product.image_urls[0] ?? "https://placehold.co/600x400";

  return (
    <Link
      href={`/products/${product.id}`}
      className="group block overflow-hidden rounded-xl border border-black/10 bg-background transition-colors hover:bg-black/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
      aria-label={product.name}
    >
      <div className="aspect-[3/2] w-full overflow-hidden bg-black/[0.03]">
        <img
          src={primaryImageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <h3 className="line-clamp-1 text-sm font-semibold tracking-tight">
          {product.name}
        </h3>
        <p className="mt-2 text-sm font-medium text-foreground/80">
          {PRICE_FORMATTER.format(product.price)}
        </p>
      </div>
    </Link>
  );
}
