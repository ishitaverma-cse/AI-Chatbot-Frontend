import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Login = () => {
    const { login } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    const selectedAssistant = location.state?.selectedAssistant

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [serverError, setServerError] = useState('')

    const validateForm = () => {
        const newErrors = {}

        if (!email.trim()) {
            newErrors.email = 'Email address is required.'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            newErrors.email = 'Please enter a valid email address.'
        }

        if (!password) {
            newErrors.password = 'Password is required.'
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setServerError('')

        if (!validateForm()) return

        try {
            setLoading(true)

            await login(email.trim(), password)

            navigate('/', {
                replace: true,
                state: { selectedAssistant },
            })
        } catch (error) {
            setServerError(
                error.response?.data?.message ||
                'Unable to log in. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    const handleEmailChange = (event) => {
        setEmail(event.target.value)
        setErrors((prev) => ({ ...prev, email: '' }))
        setServerError('')
    }

    const handlePasswordChange = (event) => {
        setPassword(event.target.value)
        setErrors((prev) => ({ ...prev, password: '' }))
        setServerError('')
    }

    return (
        <div className="aether-auth-page h-screen w-full overflow-hidden bg-[#F7F5F2] flex items-center justify-center p-3 sm:p-5">

            <div className="w-full max-w-6xl h-full max-h-[760px] bg-white rounded-[30px] overflow-hidden shadow-[0_20px_80px_rgba(76,55,96,0.09)] border border-[#EEE8F0] grid grid-cols-1 lg:grid-cols-2">
                {/* Left Branding Panel */}
                <div className="aether-auth-branding hidden lg:flex flex-col justify-between relative overflow-hidden bg-[#F0EAF7] p-12 xl:p-16">

                    <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-[#D9C8E9]/50 blur-3xl" />
                    <div className="absolute -bottom-24 -left-20 w-80 h-80 rounded-full bg-[#E9D8E9]/70 blur-3xl" />

                    <div className="relative z-10">

                        <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-2xl bg-[#9B7BD3] text-white flex items-center justify-center text-2xl shadow-lg shadow-[#9B7BD3]/20">
                                ✦
                            </div>

                            <span className="text-xl font-semibold tracking-tight text-[#302B38]">
                                Aether
                            </span>
                        </div>

                        <div className="mt-28 xl:mt-32">

                            <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#8968C4]">
                                Intelligence beyond conversation
                            </p>

                            <h1 className="text-4xl xl:text-5xl font-semibold leading-[1.2] tracking-tight text-[#302B38] mt-6">
                                A space for
                                <span className="block text-[#9B7BD3]">
                                    your next
                                </span>
                                big idea.
                            </h1>

                            <p className="text-[#817687] text-base leading-7 mt-6 max-w-sm">
                                Think freely, explore deeply and turn your curiosity into something extraordinary.
                            </p>

                        </div>

                    </div>

                    <div className="relative z-10">

                        <div className="border-t border-[#DCCFE8] pt-6 flex items-center justify-between">
                            <p className="text-xs text-[#968A9F]">
                                Your thoughts deserve room to grow.
                            </p>

                            <span className="text-[#9B7BD3] text-xl">
                                ✧
                            </span>
                        </div>

                    </div>

                </div>

                {/* Right Login Panel */}
                <div className="flex items-center justify-center p-7 sm:p-12 lg:p-14 xl:p-20">

                    <div className="w-full max-w-md">

                        {/* Mobile Branding */}
                        <div className="flex items-center gap-3 mb-12 lg:hidden">
                            <div className="w-10 h-10 rounded-xl bg-[#9B7BD3] text-white flex items-center justify-center text-xl">
                                ✦
                            </div>

                            <span className="text-xl font-semibold text-[#302B38]">
                                Aether
                            </span>
                        </div>

                        <div className="mb-9">

                            <p className="text-xs uppercase tracking-[0.2em] text-[#9B7BD3] font-semibold">
                                Welcome back
                            </p>

                            <h2 className="text-3xl font-semibold tracking-tight text-[#302B38] mt-3">
                                Sign in to Aether
                            </h2>

                            <p className="text-sm text-[#968A9F] mt-3 leading-6">
                                Pick up where your curiosity left off.
                            </p>

                        </div>

                        <form onSubmit={handleSubmit} noValidate className="space-y-6">

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium text-[#494151] mb-2">
                                    Email address
                                </label>

                                <input
                                    type="email"
                                    value={email}
                                    onChange={handleEmailChange}
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    aria-invalid={Boolean(errors.email)}
                                    className={`w-full px-4 py-3.5 rounded-xl border bg-[#FDFCFD] text-sm text-[#302B38] outline-none transition placeholder:text-[#B3AAB8] ${errors.email
                                        ? 'border-[#D97880] focus:ring-2 focus:ring-[#D97880]/10'
                                        : 'border-[#E8DFEB] focus:border-[#9B7BD3] focus:ring-4 focus:ring-[#9B7BD3]/10'
                                        }`}
                                />

                                {errors.email && (
                                    <p className="text-xs text-[#C45D68] mt-2">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-sm font-medium text-[#494151] mb-2">
                                    Password
                                </label>

                                <div className="relative">

                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={handlePasswordChange}
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        aria-invalid={Boolean(errors.password)}
                                        className={`w-full px-4 py-3.5 pr-12 rounded-xl border bg-[#FDFCFD] text-sm text-[#302B38] outline-none transition placeholder:text-[#B3AAB8] ${errors.password
                                            ? 'border-[#D97880] focus:ring-2 focus:ring-[#D97880]/10'
                                            : 'border-[#E8DFEB] focus:border-[#9B7BD3] focus:ring-4 focus:ring-[#9B7BD3]/10'
                                            }`}
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A398AD] hover:text-[#8968C4] transition"
                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    >
                                        {showPassword ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M3 3l18 18" />
                                                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                                                <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.3 4.5 9.5 7-.4.9-1.2 2-2.3 3" />
                                                <path d="M6.2 6.2C4 7.5 2.7 9.7 2.5 12c1.2 2.5 4.5 7 9.5 7 1.3 0 2.5-.3 3.5-.8" />
                                            </svg>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M2.5 12s3.3-7 9.5-7 9.5 7 9.5 7-3.3 7-9.5 7-9.5-7-9.5-7z" />
                                                <circle cx="12" cy="12" r="3" />
                                            </svg>
                                        )}
                                    </button>

                                </div>

                                {errors.password && (
                                    <p className="text-xs text-[#C45D68] mt-2">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            {/* Server Error */}
                            {serverError && (
                                <div className="bg-[#FDF0F0] border border-[#F2D5D5] text-[#B45D65] text-sm rounded-xl px-4 py-3">
                                    {serverError}
                                </div>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#9B7BD3] hover:bg-[#8968C4] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-xl py-3.5 text-sm font-semibold transition-all shadow-md shadow-[#9B7BD3]/15"
                            >
                                {loading ? 'Signing in...' : 'Sign in to Aether'}
                            </button>

                        </form>

                        <div className="mt-8 text-center">
                            <p className="text-sm text-[#817687]">
                                New to Aether?{' '}
                                <Link
                                    to="/register"
                                    state={{ selectedAssistant }}
                                    className="text-[#8968C4] font-semibold hover:text-[#7659A8] transition"
                                >
                                    Create an account
                                </Link>
                            </p>
                        </div>

                        <p className="text-center text-[11px] text-[#B0A6B5] mt-12">
                            Your space to think, explore and create.
                        </p>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Login
