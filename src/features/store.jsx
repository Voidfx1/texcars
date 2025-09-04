import { configureStore } from '@reduxjs/toolkit';  
import CartSlice from './reducers/CartSlice'
import SiteSlice from './reducers/siteSlice'
export const store = configureStore({
  reducer: {
    cart: CartSlice,
    site: SiteSlice
  }
})