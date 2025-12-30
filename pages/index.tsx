import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { BLOG_POSTS, PRODUCTS } from "@/lib/mock-data";

const PUBLISHED_DATE_FORMATTER = new Intl.DateTimeFormat("pl-PL", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "UTC",
});

function HeroSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        backgroundImage: "url(https://placehold.co/1600x900?text=Dog+Mommy)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="max-w-xl">
          <p className="text-sm font-medium uppercase tracking-wide text-white/80">
            Dog Mommy Store
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Wszystko, czego potrzebuje Twoja psia miłość.
          </h1>
          <p className="mt-4 text-base leading-7 text-white/85">
            Akcesoria, zabawki i pielęgnacja w estetyce, którą pokochasz. Szybka
            wysyłka i produkty wybrane z troską o komfort psa.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/categories/akcesoria"
              className="inline-flex h-11 items-center justify-center rounded-md bg-white px-5 text-sm font-semibold text-black hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              Zobacz bestsellery
            </Link>
            <Link
              href="/blog"
              className="inline-flex h-11 items-center justify-center rounded-md border border-white/30 bg-white/0 px-5 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              Czytaj poradniki
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedProducts() {
  const featured = PRODUCTS.slice(0, 4);

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Polecane produkty
          </h2>
          <p className="mt-2 text-sm text-foreground/70">
            Sprawdź nasze aktualne hity i wybory Dog Mommy.
          </p>
        </div>
        <Link
          href="/sklep"
          className="hidden text-sm font-medium text-foreground/80 hover:text-foreground sm:inline"
        >
          Zobacz wszystkie →
        </Link>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

function LatestPosts() {
  const latestPosts = [...BLOG_POSTS]
    .sort(
      (a, b) =>
        Date.parse(b.published_at) - Date.parse(a.published_at),
    )
    .slice(0, 3);

  return (
    <section className="border-t border-black/10 bg-black/[0.01]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Z bloga Dog Mommy
            </h2>
            <p className="mt-2 text-sm text-foreground/70">
              Najnowsze wpisy: porady, pielęgnacja i inspiracje.
            </p>
          </div>
          <Link
            href="/blog"
            className="hidden text-sm font-medium text-foreground/80 hover:text-foreground sm:inline"
          >
            Wszystkie wpisy →
          </Link>
        </div>

        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {latestPosts.map((post) => (
            <li key={post.id}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block rounded-xl border border-black/10 bg-background p-5 hover:bg-black/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
              >
                <p className="text-xs font-medium uppercase tracking-wide text-foreground/60">
                  {PUBLISHED_DATE_FORMATTER.format(
                    new Date(post.published_at),
                  )}
                </p>
                <h3 className="mt-2 line-clamp-2 text-sm font-semibold tracking-tight group-hover:underline">
                  {post.title}
                </h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <FeaturedProducts />
      <LatestPosts />
    </div>
  );
}
