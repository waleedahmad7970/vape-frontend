import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '@/lib/features/cart/cartSlice'
import authReducer from '@/lib/features/auth/authSlice'
import ordersReducer from '@/lib/features/orders/ordersSlice'
import usersReducer from '@/lib/features/users/usersSlice'
import { categoriesReducer, productsReducer } from '@/lib/features/catalog/catalogSlices'
import { authApi, productsApi, categoriesApi, cartApi, ordersApi, usersApi } from '@/lib/services/apiServices'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    categories: categoriesReducer,
    cart: cartReducer,
    orders: ordersReducer,
    users: usersReducer,
    [authApi.reducerPath]: authApi.reducer,
    [productsApi.reducerPath]: productsApi.reducer,
    [categoriesApi.reducerPath]: categoriesApi.reducer,
    [cartApi.reducerPath]: cartApi.reducer,
    [ordersApi.reducerPath]: ordersApi.reducer,
    [usersApi.reducerPath]: usersApi.reducer,
  },
  middleware: (getDefault) => getDefault().concat(authApi.middleware, productsApi.middleware, categoriesApi.middleware, cartApi.middleware, ordersApi.middleware, usersApi.middleware),
})
