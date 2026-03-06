import axios from 'axios'
import { message } from 'antd'

const request = axios.create({
    baseURL: '/api/v1',
    timeout: 10000,
})

request.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

request.interceptors.response.use(
    (response) => {
        return response.data
    },
    (error) => {
        const msg = error.response?.data?.detail || '网络请求错误'
        message.error(msg)
        return Promise.reject(error)
    }
)

export default request
