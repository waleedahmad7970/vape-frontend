import { createSlice } from '@reduxjs/toolkit'

const initialState = { user: null, accessToken: null, status: 'signedOut' }
const authSlice = createSlice({ name: 'auth', initialState, reducers: {
  setCredentials: (state, action) => { state.user = action.payload.user; state.accessToken = action.payload.accessToken; state.status = 'authenticated' },
  signOut: (state) => { state.user = null; state.accessToken = null; state.status = 'signedOut' },
} })
export const { setCredentials, signOut } = authSlice.actions
export default authSlice.reducer
