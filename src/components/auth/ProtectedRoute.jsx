import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const ProtectedRoute = () => {
    const { user, loading } = useAuth()

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center"
                style={{
                    backgroundColor: 'var(--aether-bg)',
                    color: 'var(--aether-text)',
                }}
            >
                <div className="text-center">
                    <div
                        className="w-10 h-10 border-4 rounded-full animate-spin mx-auto"
                        style={{
                            borderColor: 'var(--aether-border)',
                            borderTopColor: 'var(--aether-accent)',
                        }}
                    />

                    <p
                        className="text-sm mt-4"
                        style={{ color: 'var(--aether-muted)' }}
                    >
                        Preparing your Aether workspace...
                    </p>
                </div>
            </div>
        )
    }

    return user ? <Outlet /> : <Navigate to="/login" replace />
}

export default ProtectedRoute
