import { createApi } from '@reduxjs/toolkit/query/react'
import axiosBaseQuery from '@/lib/api/baseQuery'

const api = (reducerPath, tagTypes) => createApi({ reducerPath, baseQuery: axiosBaseQuery(), tagTypes, endpoints: () => ({}) })
export const authApi = api('authApi', ['User'])
export const productsApi = api('productsApi', ['Products'])
export const categoriesApi = api('categoriesApi', ['Categories'])
export const cartApi = api('cartApi', ['Cart'])
export const ordersApi = api('ordersApi', ['Orders'])
export const usersApi = api('usersApi', ['User'])
