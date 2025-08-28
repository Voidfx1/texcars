import { configureStore } from '@reduxjs/toolkit';  
import CartSlice from './reducers/CartSlice';
export const store = configureStore({
  reducer: {
    cart: CartSlice
  }
})