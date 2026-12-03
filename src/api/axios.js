import axios from 'axios'

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'https://aether-ai-chatbot-backend-5ao4.onrender.com/api',
    headers: {
        'Content-Type': 'application/json',
    },
})

// Automatically attach JWT to requests
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('aether-token')

        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }

        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

export default API
