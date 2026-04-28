import { createSlice } from '@reduxjs/toolkit';

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: { byUser: {} },
  reducers: {
    toggleFavorite: (state, action) => {
      const { restaurant, userLogin } = action.payload;
      if (!state.byUser[userLogin]) state.byUser[userLogin] = [];
      const exists = state.byUser[userLogin].some(fav => fav.id === restaurant.id);
      if (exists) {
        state.byUser[userLogin] = state.byUser[userLogin].filter(fav => fav.id !== restaurant.id);
      } else {
        state.byUser[userLogin].push(restaurant);
      }
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;