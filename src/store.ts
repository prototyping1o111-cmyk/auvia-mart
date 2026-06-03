import { create } from 'zustand';

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
}

interface StoreState {
  cart: CartItem[];
  isCartOpen: boolean;
  activeProductId: string | null;
  theme: 'light' | 'dark';
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (id: string, size: string) => void;
  updateQuantity: (id: string, size: string, delta: number) => void;
  toggleCart: (open?: boolean) => void;
  setActiveProduct: (id: string | null) => void;
  clearCart: () => void;
  toggleTheme: () => void;
}

export const useStore = create<StoreState>((set) => ({
  cart: [],
  isCartOpen: false,
  activeProductId: null,
  theme: 'light',
  addToCart: (item) => set((state) => {
    const existingIndex = state.cart.findIndex((i) => i.id === item.id && i.size === item.size);
    if (existingIndex > -1) {
      const newCart = [...state.cart];
      newCart[existingIndex].quantity += 1;
      return { cart: newCart, isCartOpen: true };
    }
    return { cart: [...state.cart, { ...item, quantity: 1 }], isCartOpen: true };
  }),
  removeFromCart: (id, size) => set((state) => ({
    cart: state.cart.filter((i) => !(i.id === id && i.size === size))
  })),
  updateQuantity: (id, size, delta) => set((state) => ({
    cart: state.cart.map((i) => 
      (i.id === id && i.size === size) 
        ? { ...i, quantity: Math.max(1, i.quantity + delta) } 
        : i
    )
  })),
  toggleCart: (open) => set((state) => ({ isCartOpen: open ?? !state.isCartOpen })),
  setActiveProduct: (id) => set({ activeProductId: id }),
  clearCart: () => set({ cart: [] }),
  toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
}));
