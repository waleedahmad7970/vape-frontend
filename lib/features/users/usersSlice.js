import { createSlice } from '@reduxjs/toolkit'
const usersSlice = createSlice({ name: 'users', initialState: { profile: null, status: 'idle' }, reducers: { setProfile: (state, action) => { state.profile = action.payload; state.status = 'succeeded' }, setProfileLoading: (state) => { state.status = 'loading' } } })
export const { setProfile, setProfileLoading } = usersSlice.actions
export default usersSlice.reducer
