import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Cart, CartItem } from '@/types'

interface CartState {
  cart: Cart
  addToCart: (item: CartItem) => void
  removeFromCart: (itemId: number) => void
  updateQuantity: (itemId: number, quantity: number) => void
  clearCart: () => void
  getTotal: () => number
  getItemCount: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: {
        items: [],
        total: 0,
      },
      addToCart: (item: CartItem) => {
        set((state) => {
          const existingItem = state.cart.items.find(
            (i) => i.product_id === item.product_id
          )

          let items: CartItem[]
          if (existingItem) {
            items = state.cart.items.map((i) =>
              i.product_id === item.product_id
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            )
          } else {
            items = [...state.cart.items, item]
          }

          return {
            cart: {
              items,
              total: items.reduce((sum, i) => sum + parseFloat(i.price) * i.quantity, 0),
            },
          }
        })
      },
      removeFromCart: (itemId: number) => {
        set((state) => {
          const items = state.cart.items.filter((i) => i.id !== itemId)
          return {
            cart: {
              items,
              total: items.reduce((sum, i) => sum + parseFloat(i.price) * i.quantity, 0),
            },
          }
        })
      },
      updateQuantity: (itemId: number, quantity: number) => {
        if (quantity <= 0) {
          get().removeFromCart(itemId)
          return
        }

        set((state) => {
          const items = state.cart.items.map((i) =>
            i.id === itemId ? { ...i, quantity } : i
          )
          return {
            cart: {
              items,
              total: items.reduce((sum, i) => sum + parseFloat(i.price) * i.quantity, 0),
            },
          }
        })
      },
      clearCart: () => {
        set({
          cart: {
            items: [],
            total: 0,
          },
        })
      },
      getTotal: () => get().cart.total,
      getItemCount: () =>
        get().cart.items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    {
      name: 'haboya-cart-storage',
    }
  )
)

interface UIState {
  isMenuOpen: boolean
  isSearchOpen: boolean
  isCartOpen: boolean
  toggleMenu: () => void
  toggleSearch: () => void
  toggleCart: () => void
  closeMenu: () => void
  closeSearch: () => void
  closeCart: () => void
}

export const useUIStore = create<UIState>((set) => ({
  isMenuOpen: false,
  isSearchOpen: false,
  isCartOpen: false,
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  closeMenu: () => set({ isMenuOpen: false }),
  closeSearch: () => set({ isSearchOpen: false }),
  closeCart: () => set({ isCartOpen: false }),
}))
