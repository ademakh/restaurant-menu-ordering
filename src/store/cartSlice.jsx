import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { byUser: {} },
  reducers: {
    addToCart: (state, action) => {
      const { dish, restaurantName, userLogin } = action.payload;
      if (!state.byUser[userLogin]) state.byUser[userLogin] = [];
      state.byUser[userLogin].push({ ...dish, cartId: Date.now(), restaurantName });
    },
    removeFromCart: (state, action) => {
      const { cartId, userLogin } = action.payload;
      if (!state.byUser[userLogin]) return;
      state.byUser[userLogin] = state.byUser[userLogin].filter(item => item.cartId !== cartId);
    },
    clearCart: (state, action) => {
      const { userLogin } = action.payload;
      state.byUser[userLogin] = [];
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;