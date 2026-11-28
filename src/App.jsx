import { Routes, Route, Navigate } from 'react-router-dom'

import Login from './pages/Login'
import Register from './pages/Register'
import Assistants from './pages/Assistants'
import Chat from './pages/Chat'
import ProtectedRoute from './components/auth/ProtectedRoute'

function App() {
    return (
        <Routes>

            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
                <Route path="/" element={<Assistants />} />
                <Route path="/chat/:conversationId" element={<Chat />} />
            </Route>

            {/* Redirect unknown routes */}
            <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
    )
}

export default App
