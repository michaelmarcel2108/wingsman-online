import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      cartItems: [],
      isCartOpen: false,

      setIsCartOpen: (open) => set({ isCartOpen: open }),
      
      addToCart: (product) => {
        const { cartItems } = get();
        const existing = cartItems.find((item) => item.id === product.id);

        if (existing) {
          set({
            cartItems: cartItems.map((item) =>
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ),
          });
        } else {
          set({ cartItems: [...cartItems, { ...product, quantity: 1 }] });
        }
      },

      removeFromCart: (id) => set({
        cartItems: get().cartItems.filter((item) => item.id !== id)
      }),

      getTotalItems: () => get().cartItems.reduce((sum, item) => sum + item.quantity, 0),
      getTotalPrice: () => get().cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    }),
    { name: 'wingsman-storage' }
  )
);