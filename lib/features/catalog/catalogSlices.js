import { createSlice } from '@reduxjs/toolkit'

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {
    setProducts: (state, action) => { state.items = action.payload; state.status = 'succeeded' },
    setProductsLoading: (state) => { state.status = 'loading' },
    setProductsError: (state, action) => { state.status = 'failed'; state.error = action.payload },
  },
})
const categoriesSlice = createSlice({
  name: 'categories',
  initialState: { items: [], status: 'idle' },
  reducers: {
    setCategories: (state, action) => { state.items = action.payload; state.status = 'succeeded' },
    setCategoriesLoading: (state) => { state.status = 'loading' },
  },
})
export const { setProducts, setProductsLoading, setProductsError } = productsSlice.actions
export const { setCategories, setCategoriesLoading } = categoriesSlice.actions
export const productsReducer = productsSlice.reducer
export const categoriesReducer = categoriesSlice.reducer
