"use client";

import Link from "next/link";
import { Menu, ShoppingCart, User, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import CartDrawer from "@/components/cart/CartDrawer";
import { useCart } from "@/context/CartContext";

const NAV_ITEMS = [
  { label: "Akcesoria", href: "/categories/akcesoria" },
  { label: "Jedzenie", href: "/categories/jedzenie" },
  { label: "Zabawki", href: "/categories/zabawki" },
  { label: "Blog", href: "/blog" },
  { label: "O Nas", href: "/o-nas" },
] as const;

export default function Header() {
  const { itemCount } = useCart();
  const menuId = useId();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    }

    if (!isMobileMenuOpen) return;

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-black/10 bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="text-base font-semibold tracking-tight hover:opacity-90"
            aria-label="Dog Mommy — strona główna"
          >
            Dog Mommy
          </Link>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Nawigacja">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-foreground/80 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/konto"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground/80 hover:bg-black/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
              aria-label="Konto"
            >
              <User className="h-5 w-5" />
            </Link>

            <button
              type="button"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground/80 hover:bg-black/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
              aria-label="Koszyk"
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsCartOpen(true);
              }}
            >
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 ? (
                <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-foreground px-1 text-[11px] font-semibold text-background">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              ) : null}
            </button>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground/80 hover:bg-black/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20 md:hidden"
              aria-controls={menuId}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? "Zamknij menu" : "Otwórz menu"}
              onClick={() => {
                setIsCartOpen(false);
                setIsMobileMenuOpen((value) => !value);
              }}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        <div
          id={menuId}
          className={[
            "md:hidden",
            isMobileMenuOpen ? "block" : "hidden",
          ].join(" ")}
        >
          <div className="border-t border-black/10 bg-background">
            <nav className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
              <ul className="flex flex-col gap-2">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-foreground/90 hover:bg-black/5 hover:text-foreground"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                      <span className="text-xs text-foreground/50">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <CartDrawer open={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
