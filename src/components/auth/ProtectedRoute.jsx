import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const ProtectedRoute = () => {
    const { user, loading } = useAuth()

    if (loading) {
        return (
            <div className="min-h-screen bg-[#F7F5F2] flex items-center justify-center">
                <div className="text-center">
                    <div className="w-10 h-10 border-4 border-[#EAE3F7] border-t-[#9B7BD3] rounded-full animate-spin mx-auto" />

                    <p className="text-sm text-[#817687] mt-4">
                        Preparing your Aether workspace...
                    </p>
                </div>
            </div>
        )
    }

    return user ? <Outlet /> : <Navigate to="/login" replace />
}

export default ProtectedRoute
