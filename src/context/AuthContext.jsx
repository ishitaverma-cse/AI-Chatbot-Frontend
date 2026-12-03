import { createContext, useContext, useState, useEffect } from 'react'
import API from '../api/axios'
import socket from '../api/socket'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [token, setToken] = useState(localStorage.getItem('aether-token'))
    const [loading, setLoading] = useState(true)

    // Restore the logged-in user's session
    useEffect(() => {
        const restoreSession = async () => {
            if (!token) {
                setLoading(false)
                return
            }

            try {
                const { data } = await API.get('/auth/me', {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                })

                setUser(data.user)
            } catch (error) {
                localStorage.removeItem('aether-token')
                setToken(null)
                setUser(null)
            } finally {
                setLoading(false)
            }
        }

        restoreSession()
    }, [])

    // Apply and preserve the user's selected theme globally
    useEffect(() => {
        const userTheme = user?.preferences?.theme

        const savedTheme =
            userTheme || localStorage.getItem('aether-theme') || 'light'

        document.documentElement.classList.toggle(
            'dark',
            savedTheme === 'dark'
        )

        // Preserve the theme even after logout
        if (userTheme) {
            localStorage.setItem('aether-theme', userTheme)
        }
    }, [user])

    // Manage Socket.IO connection
    useEffect(() => {
        if (user && token) {
            socket.connect()

            console.log('Aether Socket.IO connection initiated')
        } else {
            socket.disconnect()
        }

        return () => {
            socket.disconnect()
        }
    }, [user, token])

    // Register a new user
    const register = async (name, email, password) => {
        const { data } = await API.post('/auth/register', {
            name,
            email,
            password,
        })

        localStorage.setItem('aether-token', data.token)
        setToken(data.token)
        setUser(data.user)

        return data
    }

    // Login an existing user
    const login = async (email, password) => {
        const { data } = await API.post('/auth/login', {
            email,
            password,
        })

        localStorage.setItem('aether-token', data.token)
        setToken(data.token)
        setUser(data.user)

        return data
    }

    // Update the current user's preferences
    const updatePreferences = async (preferences) => {
        const { data } = await API.patch('/auth/preferences', preferences)

        setUser(data.user)

        return data
    }

    // Logout the current user
    const logout = () => {
        localStorage.removeItem('aether-token')
        setToken(null)
        setUser(null)
        socket.disconnect()
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                register,
                login,
                logout,
                updatePreferences,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

// Custom hook to access authentication
export const useAuth = () => {
    return useContext(AuthContext)
}
