import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import restaurantService from '../services/restaurantService';

// Async thunks
export const fetchRestaurants = createAsyncThunk(
  'restaurants/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await restaurantService.getAll();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const createRestaurant = createAsyncThunk(
  'restaurants/create',
  async (restaurant, { rejectWithValue }) => {
    try {
      return await restaurantService.create(restaurant);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const removeRestaurant = createAsyncThunk(
  'restaurants/remove',
  async (id, { rejectWithValue }) => {
    try {
      await restaurantService.remove(id);
      return id;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateRestaurantApi = createAsyncThunk(
  'restaurants/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      return await restaurantService.update(id, data);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const restaurantsSlice = createSlice({
  name: 'restaurants',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {
    // локальные операции с блюдами (не требуют отдельного API)
    addDish: (state, action) => {
      const { restaurantId, dish } = action.payload;
      const restaurant = state.list.find(r => r.id === restaurantId);
      if (restaurant) restaurant.dishes.push(dish);
    },
    deleteDish: (state, action) => {
      const { restaurantId, dishId } = action.payload;
      const restaurant = state.list.find(r => r.id === restaurantId);
      if (restaurant) restaurant.dishes = restaurant.dishes.filter(d => d.id !== dishId);
    },
    updateDish: (state, action) => {
      const { restaurantId, dish } = action.payload;
      const restaurant = state.list.find(r => r.id === restaurantId);
      if (restaurant) {
        const idx = restaurant.dishes.findIndex(d => d.id === dish.id);
        if (idx !== -1) restaurant.dishes[idx] = dish;
      }
    },
  },
  extraReducers: (builder) => {
    // fetchRestaurants
    builder
      .addCase(fetchRestaurants.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRestaurants.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchRestaurants.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
    // createRestaurant
      .addCase(createRestaurant.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
    // removeRestaurant
      .addCase(removeRestaurant.fulfilled, (state, action) => {
        state.list = state.list.filter(r => r.id !== action.payload);
      })
    // updateRestaurantApi
      .addCase(updateRestaurantApi.fulfilled, (state, action) => {
        const idx = state.list.findIndex(r => r.id === action.payload.id);
        if (idx !== -1) state.list[idx] = action.payload;
      });
  },
});

export const { addDish, deleteDish, updateDish } = restaurantsSlice.actions;
export default restaurantsSlice.reducer;