import { createSlice } from '@reduxjs/toolkit';

const initialRestaurants = [
  {
    id: 1,
    name: "HAYAT",
    rating: 5,
    category: "Family",
    image: "https://i.pinimg.com/1200x/cc/e7/db/cce7dbfe298e6befcb9c4c1798dc6d69.jpg",
    dishes: [
      { id: 1, name: "Pasta carbonara", image: "https://i.pinimg.com/736x/cb/71/92/cb71920af485d2ee9b4a11fd577c75a9.jpg", price: 4500 },
      { id: 2, name: "Pizza Margherita", image: "https://i.pinimg.com/736x/61/89/e1/6189e1a3f01e977cfe36ee3b3e876ca1.jpg", price: 5500 },
    ]
  },
  {
    id: 2,
    name: "ZIRA",
    rating: 4,
    category: "Family",
    image: "https://i.pinimg.com/1200x/d1/0f/13/d10f1334ff8c1aa92e3b531090575258.jpg",
    dishes: [
      { id: 1, name: "Sushi Roll", image: "https://i.pinimg.com/736x/52/eb/0d/52eb0d5cc13cae10554084d816a65d94.jpg", price: 6000 },
      { id: 2, name: "Pasta carbonara", image: "https://i.pinimg.com/736x/cb/71/92/cb71920af485d2ee9b4a11fd577c75a9.jpg", price: 4500 }
    ]
  },
  {
    id: 3,
    name: "LOVA KITCHEN",
    rating: 5,
    category: "Bar/Pub",
    image: "https://i.pinimg.com/736x/d1/4f/ad/d14fad302daca5446ce49fd765c0be97.jpg",
    dishes: [
      { id: 1, name: "Burger", image: "https://i.pinimg.com/736x/52/eb/0d/52eb0d5cc13cae10554084d816a65d94.jpg", price: 6000 },
      { id: 2, name: "French Fries", image: "https://i.pinimg.com/736x/cb/71/92/cb71920af485d2ee9b4a11fd577c75a9.jpg", price: 2500 }
    ]
  }
];

const restaurantsSlice = createSlice({
  name: 'restaurants',
  initialState: { list: initialRestaurants },
  reducers: {
    addRestaurant: (state, action) => {
      state.list.push(action.payload);
    },
    deleteRestaurant: (state, action) => {
      state.list = state.list.filter(r => r.id !== action.payload);
    },
    updateRestaurant: (state, action) => {
      const index = state.list.findIndex(r => r.id === action.payload.id);
      if (index !== -1) state.list[index] = action.payload;
    },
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
});

export const { addRestaurant, deleteRestaurant, updateRestaurant, addDish, deleteDish, updateDish } = restaurantsSlice.actions;
export default restaurantsSlice.reducer;