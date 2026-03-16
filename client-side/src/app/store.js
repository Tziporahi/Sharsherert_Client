import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../features/products/productsSlice';
// Add other reducers as needed, e.g., cartReducer, userReducer

export const myStore = configureStore({
  reducer: {
    products: productsReducer,
    // cart: cartReducer,
    // user: userReducer,
  },
});