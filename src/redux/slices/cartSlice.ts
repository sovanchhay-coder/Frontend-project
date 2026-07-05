import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

/**
 * Cart holds only lightweight references (product id + quantity + a snapshot of
 * display fields). The authoritative product data always comes from TanStack
 * Query — never the full product object graph.
 */
export interface CartItem {
  productId: string;
  name: string;
  price: number;
  imageUrl?: string;
  quantity: number;
  maxStock?: number;
}

export interface CartState {
  items: CartItem[];
  couponCode: string | null;
}

const initialState: CartState = {
  items: [],
  couponCode: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (
      state,
      action: PayloadAction<Omit<CartItem, "quantity"> & { quantity?: number }>,
    ) => {
      const { quantity = 1, ...rest } = action.payload;
      const existing = state.items.find(
        (item) => item.productId === rest.productId,
      );
      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({ ...rest, quantity });
      }
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        (item) => item.productId !== action.payload,
      );
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ productId: string; quantity: number }>,
    ) => {
      const item = state.items.find(
        (entry) => entry.productId === action.payload.productId,
      );
      if (item) {
        item.quantity = Math.max(1, action.payload.quantity);
      }
    },
    applyCoupon: (state, action: PayloadAction<string | null>) => {
      state.couponCode = action.payload;
    },
    clearCart: (state) => {
      state.items = [];
      state.couponCode = null;
    },
  },
});

export const { addItem, removeItem, updateQuantity, applyCoupon, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
