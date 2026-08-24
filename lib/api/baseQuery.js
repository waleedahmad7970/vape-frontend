import { apiClient } from './axios'

const axiosBaseQuery = () => async ({ url, method = 'GET', data, params }) => {
  try {
    const result = await apiClient({ url, method, data, params })
    return { data: result.data }
  } catch (error) {
    return { error: { status: error.response?.status, data: error.response?.data || error.message } }
  }
}
export default axiosBaseQuery
