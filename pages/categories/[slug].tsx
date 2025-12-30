import Head from "next/head";
import Link from "next/link";
import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS, type Category, type Product } from "@/lib/mock-data";

type PageProps = {
  category: Category;
  products: Product[];
};

export const getStaticPaths: GetStaticPaths<{ slug: string }> = async () => {
  return {
    paths: CATEGORIES.map((category) => ({
      params: { slug: category.slug },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<PageProps, { slug: string }> = async (
  context,
) => {
  const slug = context.params?.slug;
  const category = CATEGORIES.find((item) => item.slug === slug);

  if (!category) return { notFound: true };

  const products = PRODUCTS.filter((product) => product.category_slug === category.slug);

  return {
    props: {
      category,
      products,
    },
  };
};

export default function CategoryPage({
  category,
  products,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>{category.name} — Dog Mommy</title>
        <meta
          name="description"
          content={`Produkty w kategorii ${category.name} w sklepie Dog Mommy.`}
        />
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
            <li>Kategorie</li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-foreground">{category.name}</li>
          </ol>
        </nav>

        <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {category.name}
            </h1>
            <p className="mt-2 text-sm text-foreground/70">
              Znaleziono: {products.length}{" "}
              {products.length === 1 ? "produkt" : "produkty"}
            </p>
          </div>
          <Link
            href="/"
            className="text-sm font-medium text-foreground/80 hover:text-foreground"
          >
            Wróć do strony głównej →
          </Link>
        </header>

        {products.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-black/10 bg-black/[0.02] p-6">
            <p className="text-sm text-foreground/80">
              Brak produktów w tej kategorii. Wróć później — stale uzupełniamy
              ofertę.
            </p>
          </div>
        )}
      </div>
    </>
  );
}

