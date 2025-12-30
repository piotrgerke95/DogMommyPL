"use client";

import Link from "next/link";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/context/CartContext";

const PRICE_FORMATTER = new Intl.NumberFormat("pl-PL", {
  style: "currency",
  currency: "PLN",
});

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, itemCount, subtotal, clearCart, removeFromCart, updateQuantity } =
    useCart();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    if (!open) return;

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <button
        type="button"
        className="absolute inset-0 bg-black/45"
        onClick={onClose}
        aria-label="Zamknij koszyk"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Koszyk"
        className="absolute right-0 top-0 h-full w-full max-w-md border-l border-black/10 bg-background shadow-xl"
      >
        <div className="flex h-16 items-center justify-between border-b border-black/10 px-4">
          <h2 className="text-base font-semibold tracking-tight">
            Koszyk <span className="text-foreground/60">({itemCount})</span>
          </h2>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground/70 hover:bg-black/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
            onClick={onClose}
            aria-label="Zamknij"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex h-[calc(100%-4rem)] flex-col">
          <div className="flex-1 overflow-auto p-4">
            {items.length === 0 ? (
              <div className="rounded-2xl border border-black/10 bg-black/[0.02] p-6">
                <p className="text-sm text-foreground/80">
                  Twój koszyk jest pusty.
                </p>
                <Link
                  href="/"
                  className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-md bg-foreground px-4 text-sm font-semibold text-background hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
                  onClick={onClose}
                >
                  Wróć na stronę główną
                </Link>
              </div>
            ) : (
              <ul className="space-y-4">
                {items.map((item) => {
                  const lineTotal = item.price * item.quantity;
                  const imageUrl = item.image_url || "https://placehold.co/600x400";

                  return (
                    <li
                      key={item.productId}
                      className="flex gap-3 rounded-2xl border border-black/10 bg-background p-3"
                    >
                      <div className="h-16 w-24 overflow-hidden rounded-xl bg-black/[0.03]">
                        <img
                          src={imageUrl}
                          alt={item.name}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <p className="line-clamp-2 text-sm font-semibold tracking-tight">
                            {item.name}
                          </p>
                          <button
                            type="button"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground/60 hover:bg-black/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
                            onClick={() => removeFromCart(item.productId)}
                            aria-label={`Usuń ${item.name} z koszyka`}
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <p className="mt-1 text-sm text-foreground/70">
                          {PRICE_FORMATTER.format(item.price)}
                        </p>

                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="inline-flex items-center overflow-hidden rounded-md border border-black/10">
                            <button
                              type="button"
                              className="inline-flex h-9 w-9 items-center justify-center text-foreground/70 hover:bg-black/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
                              onClick={() =>
                                updateQuantity(item.productId, item.quantity - 1)
                              }
                              aria-label="Zmniejsz ilość"
                            >
                              <Minus className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <span className="min-w-10 px-2 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              className="inline-flex h-9 w-9 items-center justify-center text-foreground/70 hover:bg-black/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
                              onClick={() =>
                                updateQuantity(item.productId, item.quantity + 1)
                              }
                              aria-label="Zwiększ ilość"
                            >
                              <Plus className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>

                          <p className="text-sm font-semibold tracking-tight">
                            {PRICE_FORMATTER.format(lineTotal)}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="border-t border-black/10 p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground/70">Suma</span>
              <span className="font-semibold tracking-tight">
                {PRICE_FORMATTER.format(subtotal)}
              </span>
            </div>

            <div className="mt-4 flex gap-2">
              <Link
                href="/checkout"
                className="inline-flex h-11 flex-1 items-center justify-center rounded-md bg-foreground px-4 text-sm font-semibold text-background hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
                onClick={onClose}
              >
                Do kasy
              </Link>
              <button
                type="button"
                className="inline-flex h-11 items-center justify-center rounded-md border border-black/10 px-4 text-sm font-semibold text-foreground/80 hover:bg-black/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
                onClick={clearCart}
                disabled={items.length === 0}
              >
                Wyczyść
              </button>
            </div>

            <p className="mt-2 text-xs text-foreground/60">
              Checkout to placeholder — podłączymy płatności później.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

