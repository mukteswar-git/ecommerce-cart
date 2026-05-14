import { create } from "zustand";
import { persist } from "zustand/middleware";

const calculateTotals = (items) => {
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return { totalPrice, totalItems };
};

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      totalPrice: 0,
      totalItems: 0,

      addToCart: (product) => {
        const existing = get().items.find((i) => i.id === product.id);

        let updatedItems;

        if (existing) {
          updatedItems = get().items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          );
        } else {
          updatedItems = [...get().items, { ...product, quantity: 1 }];
        }

        const totals = calculateTotals(updatedItems);

        set({
          items: updatedItems,
          ...totals,
        });
      },

      removeFromCart: (id) => {
        const updatedItems = get().items.filter((item) => item.id !== id);
        const totals = calculateTotals(updatedItems);

        set({
          items: updatedItems,
          ...totals,
        });
      },

      updateQuantity: (id, quantity) => {
        if (typeof quantity !== "number" || quantity < 0) return;

        let updatedItems;

        if (quantity === 0) {
          updatedItems = get().items.filter((item) => item.id !== id);
        } else {
          updatedItems = get().items.map((item) =>
            item.id === id ? { ...item, quantity } : item,
          );
        }

        const totals = calculateTotals(updatedItems);

        set({
          items: updatedItems,
          ...totals,
        });
      },

      clearCart: () =>
        set({
          items: [],
          totalPrice: 0,
          totalItems: 0,
        }),
    }),
    {
      name: "cart-storage",
      partialize: (state) => ({
        items: state.items,
        totalPrice: state.totalPrice,
        totalItems: state.totalItems,
      }),
    },
  ),
);

export default useCartStore;
