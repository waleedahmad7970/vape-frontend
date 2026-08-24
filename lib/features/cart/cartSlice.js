import { createSlice } from '@reduxjs/toolkit'

const initialState = { items: [] }

const cartSlice = createSlice({
  name: 'cart', initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = state.items.find((entry) => entry.id === action.payload.id)
      if (item) item.quantity += 1
      else state.items.push({ ...action.payload, quantity: 1 })
    },
    removeFromCart: (state, action) => { state.items = state.items.filter((item) => item.id !== action.payload) },
    setQuantity: (state, action) => {
      const item = state.items.find((entry) => entry.id === action.payload.id)
      if (!item) return
      if (action.payload.quantity <= 0) state.items = state.items.filter((entry) => entry.id !== action.payload.id)
      else item.quantity = action.payload.quantity
    },
    clearCart: (state) => { state.items = [] },
  },
})
export const { addToCart, removeFromCart, setQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer
