import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "@/data/products";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface ECommerceState {
  cart: CartItem[];
  wishlist: string[]; // List of product IDs
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  
  // Cart Actions
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: (open?: boolean) => void;
  
  // Wishlist Actions
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Checkout Modal State
  toggleCheckout: (open?: boolean) => void;
  
  // Computed values
  getCartSubtotal: () => number;
  getCartItemsCount: () => number;
  
  // Custom Cursor State
  cursorState: "default" | "view" | "hidden";
  setCursorState: (state: "default" | "view" | "hidden") => void;
}

export const useStore = create<ECommerceState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      isCartOpen: false,
      isCheckoutOpen: false,
      cursorState: "default",

      setCursorState: (cursorState) => set({ cursorState }),

      addToCart: (product, quantity = 1) => {
        set((state) => {
          const existingIndex = state.cart.findIndex((item) => item.product.id === product.id);
          
          if (existingIndex > -1) {
            const updatedCart = [...state.cart];
            updatedCart[existingIndex].quantity += quantity;
            return { cart: updatedCart, isCartOpen: true };
          }
          
          return {
            cart: [...state.cart, { product, quantity }],
            isCartOpen: true,
          };
        });
      },

      removeFromCart: (productId) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.product.id !== productId),
        }));
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        set((state) => ({
          cart: state.cart.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => set({ cart: [] }),
      
      toggleCart: (open) => {
        set((state) => ({
          isCartOpen: open !== undefined ? open : !state.isCartOpen,
        }));
      },

      toggleWishlist: (productId) => {
        set((state) => {
          const isFavorited = state.wishlist.includes(productId);
          if (isFavorited) {
            return { wishlist: state.wishlist.filter((id) => id !== productId) };
          }
          return { wishlist: [...state.wishlist, productId] };
        });
      },

      isInWishlist: (productId) => {
        return get().wishlist.includes(productId);
      },

      toggleCheckout: (open) => {
        set((state) => ({
          isCheckoutOpen: open !== undefined ? open : !state.isCheckoutOpen,
        }));
      },

      getCartSubtotal: () => {
        return get().cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
      },

      getCartItemsCount: () => {
        return get().cart.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: "kesar-co-store", // Name of the item in localStorage
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
      }), // Only persist cart and wishlist
    }
  )
);
