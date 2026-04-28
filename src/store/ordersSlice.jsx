import { createSlice } from '@reduxjs/toolkit';

const ordersSlice = createSlice({
  name: 'orders',
  initialState: { byUser: {} },
  reducers: {
    addOrder: (state, action) => {
      const { order, userLogin } = action.payload;
      if (!state.byUser[userLogin]) state.byUser[userLogin] = [];
      state.byUser[userLogin].unshift(order);
    },
  },
});

export const { addOrder } = ordersSlice.actions;
export default ordersSlice.reducer;