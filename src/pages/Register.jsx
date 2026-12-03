import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Register = () => {
    const { register } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    const selectedAssistant = location.state?.selectedAssistant

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const [errors, setErrors] = useState({})
    const [serverError, setServerError] = useState('')
    const [loading, setLoading] = useState(false)

    const validateForm = () => {
        const newErrors = {}

        if (!name.trim()) {
            newErrors.name = 'Please enter your full name.'
        } else if (name.trim().length < 2) {
            newErrors.name = 'Name must contain at least 2 characters.'
        } else if (name.trim().length > 50) {
            newErrors.name = 'Name cannot exceed 50 characters.'
        }

        if (!email.trim()) {
            newErrors.email = 'Please enter your email address.'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            newErrors.email = 'Please enter a valid email address.'
        }

        if (!password) {
            newErrors.password = 'Please create a password.'
        } else if (password.length < 6) {
            newErrors.password = 'Password must contain at least 6 characters.'
        }

        if (!confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password.'
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match.'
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

            await register(name.trim(), email.trim(), password)

            navigate('/', {
                replace: true,
                state: { selectedAssistant },
            })
        } catch (error) {
            const message = error.response?.data?.message ||
                'Unable to create your account. Please try again.'

            if (error.response?.status === 409) {
                setErrors((previous) => ({
                    ...previous,
                    email: message,
                }))
            } else {
                setServerError(message)
            }
        } finally {
            setLoading(false)
        }
    }

    const handleFieldChange = (field, value, setter) => {
        setter(value)

        setErrors((previous) => ({
            ...previous,
            [field]: '',
            ...(field === 'password' ? {
                confirmPassword: '',
            } : {}),
        }))

        setServerError('')
    }

    const EyeIcon = ({ visible }) => (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
        >
            {visible ? (
                <>
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />
                </>
            ) : (
                <>
                    <path d="m3 3 18 18" />
                    <path d="M10.6 5.1A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a15.8 15.8 0 0 1-3 3.8" />
                    <path d="M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7c1.5 0 2.8-.4 4-1" />
                </>
            )}
        </svg>
    )

    const inputClass = (field) =>
        `w-full px-4 py-3 rounded-xl border ${errors[field]
            ? 'border-[#D99A9E] bg-[#FFF9F9]'
            : 'border-[#E8DFEB] bg-[#FDFCFD]'
        } text-sm text-[#302B38] outline-none focus:border-[#9B7BD3] focus:ring-2 focus:ring-[#9B7BD3]/10 transition`

    return (
        <div className="aether-auth-page min-h-screen w-full bg-[#F7F5F2] flex items-start lg:items-center justify-center p-3 sm:p-5 lg:h-screen lg:overflow-hidden">

            <div className="w-full max-w-6xl min-h-[calc(100vh-24px)] lg:h-full lg:max-h-[760px] lg:min-h-0 bg-white rounded-[30px] overflow-hidden shadow-[0_20px_80px_rgba(76,55,96,0.09)] border border-[#EEE8F0] grid grid-cols-1 lg:grid-cols-2">

                {/* Left Branding Panel */}
                <div className="aether-auth-branding hidden lg:flex flex-col justify-between relative overflow-hidden bg-gradient-to-br from-[#F0EAF8] via-[#EAE3F7] to-[#F5E9ED] p-10 xl:p-14">

                    <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-white/30 blur-3xl" />
                    <div className="absolute -bottom-24 -left-20 w-80 h-80 rounded-full bg-[#D9C8E9]/40 blur-3xl" />

                    <div className="relative z-10">
                        <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-2xl bg-white/80 flex items-center justify-center text-[#8968C4] text-2xl shadow-sm">
                                ✦
                            </div>

                            <span className="text-xl font-semibold tracking-tight text-[#302B38]">
                                Aether
                            </span>
                        </div>

                        <div className="mt-24 xl:mt-28">
                            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#9277B4]">
                                A new perspective
                            </p>

                            <h1 className="text-4xl xl:text-5xl font-semibold leading-[1.2] text-[#302B38] mt-5">
                                Ideas begin
                                <br />
                                with a single
                                <br />
                                <span className="text-[#9877C9]">
                                    conversation.
                                </span>
                            </h1>

                            <p className="text-sm xl:text-base leading-7 text-[#766A80] mt-6 max-w-sm">
                                Create your space, explore your curiosity, and let every conversation take you somewhere new.
                            </p>
                        </div>
                    </div>

                    <div className="relative z-10 flex items-center justify-between text-xs text-[#92859B]">
                        <span>Intelligence beyond conversation.</span>
                        <span>✧</span>
                    </div>
                </div>

                {/* Registration Panel */}
                <div className="flex items-start justify-center p-6 sm:p-8 lg:p-10 xl:p-14 lg:overflow-y-auto">
                    <div className="w-full max-w-md">

                        {/* Mobile Branding */}
                        <div className="lg:hidden flex items-center gap-3 mb-12">
                            <div className="w-12 h-12 rounded-2xl bg-[#9B7BD3] text-white flex items-center justify-center text-2xl shadow-sm">
                                ✦
                            </div>

                            <span className="text-xl font-semibold tracking-tight text-[#302B38]">
                                Aether
                            </span>
                        </div>

                        <div className="mb-6">
                            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9877C9] mb-2">
                                Get started
                            </p>

                            <h2 className="text-2xl sm:text-3xl font-semibold text-[#302B38]">
                                Create your account
                            </h2>

                            <p className="text-sm text-[#968A9F] mt-2">
                                Start exploring a new way to think and create.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} noValidate className="space-y-4">

                            {/* Full Name */}
                            <div>
                                <label className="block text-sm font-medium text-[#494151] mb-2">
                                    Full name
                                </label>

                                <input
                                    type="text"
                                    value={name}
                                    onChange={(event) =>
                                        handleFieldChange('name', event.target.value, setName)
                                    }
                                    placeholder="Your name"
                                    autoComplete="name"
                                    className={inputClass('name')}
                                />

                                {errors.name && (
                                    <p className="text-xs text-[#B45D65] mt-1.5">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium text-[#494151] mb-2">
                                    Email address
                                </label>

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(event) =>
                                        handleFieldChange('email', event.target.value, setEmail)
                                    }
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    className={inputClass('email')}
                                />

                                {errors.email && (
                                    <p className="text-xs text-[#B45D65] mt-1.5">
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
                                        onChange={(event) =>
                                            handleFieldChange('password', event.target.value, setPassword)
                                        }
                                        placeholder="Create a password"
                                        autoComplete="new-password"
                                        className={`${inputClass('password')} pr-12`}
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9877C9] hover:text-[#7659A8] transition"
                                    >
                                        <EyeIcon visible={showPassword} />
                                    </button>
                                </div>

                                {errors.password && (
                                    <p className="text-xs text-[#B45D65] mt-1.5">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            {/* Confirm Password */}
                            <div>
                                <label className="block text-sm font-medium text-[#494151] mb-2">
                                    Confirm password
                                </label>

                                <div className="relative">
                                    <input
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        value={confirmPassword}
                                        onChange={(event) =>
                                            handleFieldChange('confirmPassword', event.target.value, setConfirmPassword)
                                        }
                                        placeholder="Confirm your password"
                                        autoComplete="new-password"
                                        className={`${inputClass('confirmPassword')} pr-12`}
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9877C9] hover:text-[#7659A8] transition"
                                    >
                                        <EyeIcon visible={showConfirmPassword} />
                                    </button>
                                </div>

                                {errors.confirmPassword && (
                                    <p className="text-xs text-[#B45D65] mt-1.5">
                                        {errors.confirmPassword}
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
                                className="w-full bg-[#9B7BD3] hover:bg-[#8968C4] disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-xl py-3.5 text-sm font-medium transition shadow-sm"
                            >
                                {loading ? 'Creating account...' : 'Create Aether account'}
                            </button>

                        </form>

                        <div className="mt-2 pt-5 text-center">
                            <p className="text-sm text-[#817687]">
                                Already have an account?{' '}
                                <Link
                                    to="/login"
                                    state={{ selectedAssistant }}
                                    className="text-[#8968C4] font-semibold hover:underline"
                                >
                                    Sign in
                                </Link>
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Register
