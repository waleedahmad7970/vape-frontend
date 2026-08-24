import { createSlice } from '@reduxjs/toolkit'
const ordersSlice = createSlice({ name: 'orders', initialState: { items: [], status: 'idle' }, reducers: { setOrders: (state, action) => { state.items = action.payload; state.status = 'succeeded' }, setOrdersLoading: (state) => { state.status = 'loading' } } })
export const { setOrders, setOrdersLoading } = ordersSlice.actions
export default ordersSlice.reducer
