import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type CartItem = {
  productId: string;
  name: string;
  price: number;
  image_url: string;
  quantity: number;
};

export type AddToCartInput = {
  productId: string;
  name: string;
  price: number;
  image_url?: string;
};

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addToCart: (item: AddToCartInput, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "dogmommy_cart_v1";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function normalizeQuantity(value: number) {
  if (!Number.isFinite(value)) return 1;
  return Math.max(1, Math.floor(value));
}

function parseCartItems(value: string | null): CartItem[] {
  if (!value) return [];

  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];

    return parsed.flatMap((item) => {
      if (!isRecord(item)) return [];

      const productId = typeof item.productId === "string" ? item.productId : "";
      const name = typeof item.name === "string" ? item.name : "";
      const price =
        typeof item.price === "number" && Number.isFinite(item.price)
          ? item.price
          : NaN;
      const image_url = typeof item.image_url === "string" ? item.image_url : "";
      const quantity =
        typeof item.quantity === "number" ? normalizeQuantity(item.quantity) : 1;

      if (!productId || !name || !Number.isFinite(price)) return [];

      return [
        {
          productId,
          name,
          price,
          image_url,
          quantity,
        },
      ];
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const hasLoadedFromStorage = useRef(false);

  useEffect(() => {
    try {
      const stored = parseCartItems(window.localStorage.getItem(STORAGE_KEY));
      setItems(stored);
    } catch {
      setItems([]);
    } finally {
      hasLoadedFromStorage.current = true;
    }
  }, []);

  useEffect(() => {
    if (!hasLoadedFromStorage.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  function addToCart(input: AddToCartInput, quantity = 1) {
    const safeQuantity = normalizeQuantity(quantity);
    const image_url = input.image_url ?? "";

    setItems((current) => {
      const existing = current.find((i) => i.productId === input.productId);
      if (!existing) {
        return [
          ...current,
          {
            productId: input.productId,
            name: input.name,
            price: input.price,
            image_url,
            quantity: safeQuantity,
          },
        ];
      }

      return current.map((i) =>
        i.productId === input.productId
          ? { ...i, quantity: i.quantity + safeQuantity }
          : i,
      );
    });
  }

  function removeFromCart(productId: string) {
    setItems((current) => current.filter((item) => item.productId !== productId));
  }

  function updateQuantity(productId: string, quantity: number) {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    const safeQuantity = normalizeQuantity(quantity);
    setItems((current) =>
      current.map((item) =>
        item.productId === productId ? { ...item, quantity: safeQuantity } : item,
      ),
    );
  }

  function clearCart() {
    setItems([]);
  }

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      subtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [items, itemCount, subtotal],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
