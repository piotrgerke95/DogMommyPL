import Head from "next/head";
import Link from "next/link";
import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import { ShoppingCart } from "lucide-react";
import { useMemo, useState } from "react";
import { PRODUCTS, type Product } from "@/lib/mock-data";
import { useCart } from "@/context/CartContext";

const PRICE_FORMATTER = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
});

type PageProps = {
  product: Product;
};

export const getStaticPaths: GetStaticPaths<{ slug: string }> = async () => {
  return {
    paths: PRODUCTS.map((product) => ({
      params: { slug: product.id },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<PageProps, { slug: string }> = async (
  context,
) => {
  const slug = context.params?.slug;
  const product = PRODUCTS.find((item) => item.id === slug);

  if (!product) {
    return { notFound: true };
  }

  return {
    props: { product },
  };
};

export default function ProductDetailPage({
  product,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const { addToCart } = useCart();
  const images = useMemo(
    () =>
      product.image_urls.length > 0
        ? product.image_urls
        : ["https://placehold.co/600x400"],
    [product.image_urls],
  );

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const activeImageUrl = images[activeImageIndex] ?? images[0];

  return (
    <>
      <Head>
        <title>{product.name} — Dog Mommy</title>
        <meta name="description" content={product.description} />
      </Head>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <nav className="mb-6 text-sm text-foreground/70" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-foreground">
                Strona główna
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="capitalize">{product.category_slug}</li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2">
          <section aria-label="Galeria produktu">
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-black/[0.03]">
              <div className="aspect-[3/2] w-full">
                <img
                  src={activeImageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {images.length > 1 ? (
              <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-6">
                {images.map((url, index) => {
                  const isActive = index === activeImageIndex;
                  return (
                    <button
                      key={`${url}-${index}`}
                      type="button"
                      className={[
                        "overflow-hidden rounded-xl border bg-black/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20",
                        isActive ? "border-foreground/30" : "border-black/10",
                      ].join(" ")}
                      aria-label={`Pokaż zdjęcie ${index + 1}`}
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => setActiveImageIndex(index)}
                    >
                      <div className="aspect-[3/2] w-full">
                        <img
                          src={url}
                          alt={`${product.name} — zdjęcie ${index + 1}`}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </section>

          <section aria-label="Szczegóły produktu" className="lg:pt-2">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-4 text-base leading-7 text-foreground/80">
              {product.description}
            </p>

            <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-black/10 bg-black/[0.02] p-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-foreground/60">
                  Cena
                </p>
                <p className="mt-1 text-2xl font-semibold tracking-tight">
                  {PRICE_FORMATTER.format(product.price)}
                </p>
              </div>

              <button
                type="button"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-foreground px-5 text-sm font-semibold text-background hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
                onClick={() => {
                  addToCart({
                    productId: product.id,
                    name: product.name,
                    price: product.price,
                    image_url: product.image_urls[0] ?? "https://placehold.co/600x400",
                  });
                }}
              >
                <ShoppingCart className="h-5 w-5" aria-hidden="true" />
                Dodaj do koszyka
              </button>
            </div>

            <div className="mt-6 text-sm text-foreground/70">
              <p>
                Kategoria:{" "}
                <span className="font-medium capitalize text-foreground/90">
                  {product.category_slug}
                </span>
              </p>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
