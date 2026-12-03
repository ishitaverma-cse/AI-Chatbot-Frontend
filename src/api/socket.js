import { io } from 'socket.io-client'

const SOCKET_URL = import.meta.env.VITE_API_URL
    ? import.meta.env.VITE_API_URL.replace(/\/api\/?$/, '')
    : 'https://aether-ai-chatbot-backend-5ao4.onrender.com'

const socket = io(SOCKET_URL, {
    autoConnect: false,
    auth: (callback) => {
        const token = localStorage.getItem('aether-token')

        callback({
            token,
        })
    },
})

export default socket
