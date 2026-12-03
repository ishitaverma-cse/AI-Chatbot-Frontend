import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import {
    Dumbbell,
    HeartPulse,
    BriefcaseBusiness,
    Clapperboard,
    Salad,
    BookOpen,
    Sparkles,
    LogOut,
    ArrowUpRight,
    LoaderCircle,
} from 'lucide-react'

import API from '../api/axios'
import { useAuth } from '../context/AuthContext'

const assistants = [
    {
        id: 'fitness',
        name: 'Fitness AI',
        personality: 'The Motivator',
        description: 'Build healthier habits, explore workouts and make progress towards your fitness goals.',
        icon: Dumbbell,
        color: '#D78B79',
        background: '#F9EAE5',
    },
    {
        id: 'health',
        name: 'Health AI',
        personality: 'The Caregiver',
        description: 'Explore general health topics, understand wellness and make informed everyday choices.',
        icon: HeartPulse,
        color: '#C77F91',
        background: '#F8E9EE',
    },
    {
        id: 'career',
        name: 'Career AI',
        personality: 'The Strategist',
        description: 'Navigate career decisions, strengthen professional skills and prepare for new opportunities.',
        icon: BriefcaseBusiness,
        color: '#8A78C5',
        background: '#EEEAF8',
    },
    {
        id: 'entertainment',
        name: 'Entertainment AI',
        personality: 'The Enthusiast',
        description: 'Discover movies, shows, music and fascinating conversations about pop culture.',
        icon: Clapperboard,
        color: '#C28BAF',
        background: '#F6EAF2',
    },
    {
        id: 'diet',
        name: 'Diet AI',
        personality: 'The Nutrition Guide',
        description: 'Learn about balanced nutrition, mindful eating and practical meal-planning ideas.',
        icon: Salad,
        color: '#8BA77E',
        background: '#EDF3E9',
    },
    {
        id: 'books',
        name: 'Books AI',
        personality: 'The Bibliophile',
        description: 'Find your next favourite read, explore authors and discover stories worth remembering.',
        icon: BookOpen,
        color: '#B28B63',
        background: '#F5EEE4',
    },
]

function Assistants() {
    const navigate = useNavigate()
    const location = useLocation()
    const handledSelectedAssistant = useRef(null)

    const { user, logout } = useAuth()

    const isDark =
        (user?.preferences?.theme ||
            localStorage.getItem('aether-theme') ||
            'light') === 'dark'
            
    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDark)
    }, [isDark])

    const [loadingAssistant, setLoadingAssistant] = useState(null)
    const [error, setError] = useState('')

    const handleSelectAssistant = async (botType) => {
        if (!user) {
            navigate('/register', {
                state: { selectedAssistant: botType },
            })
            return
        }

        if (loadingAssistant) return

        setLoadingAssistant(botType)
        setError('')

        try {
            const { data } = await API.post('/conversations', {
                botType,
            })

            const conversationId = data.conversation?._id

            if (!conversationId) {
                throw new Error('Conversation ID was not returned.')
            }

            navigate(`/chat/${conversationId}`)
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to start a conversation. Please try again.'
            )
            setLoadingAssistant(null)
        }
    }

    useEffect(() => {
        const selectedAssistant = location.state?.selectedAssistant

        if (!user || !selectedAssistant) return

        if (handledSelectedAssistant.current === selectedAssistant) return

        handledSelectedAssistant.current = selectedAssistant

        // Clear navigation state so it cannot trigger again on refresh
        navigate('/', {
            replace: true,
            state: null,
        })

        handleSelectAssistant(selectedAssistant)
    }, [user, location.state, navigate])

    const handleLogout = () => {
        logout()
        navigate('/login', { replace: true })
    }

    return (
        <div className="min-h-screen bg-[#F7F5F2] dark:bg-[#17151B] text-[#302B38] dark:text-[#F3EFF8] transition-colors duration-300">

            {/* Top Navigation */}
            <header className="h-[76px] border-b border-[#EAE3E9] dark:border-[#302B38] bg-[#F7F5F2]/90 dark:bg-[#17151B]/95 backdrop-blur-md flex items-center justify-between px-5 md:px-10">

                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#9B7BD3] text-white flex items-center justify-center text-xl font-bold">
                        {(user?.preferences?.chatbotName || 'Aether').charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h1 className="text-xl font-semibold tracking-tight">
                            {user?.preferences?.chatbotName || 'Aether'}
                        </h1>
                        <p className="text-[11px] text-[#968A9F] dark:text-[#A69BAF]">
                            Intelligence beyond conversation.
                        </p>
                    </div>
                </div>


                <div className="flex items-center gap-3">

                    {user ? (
                        <>
                            <div className="hidden sm:block text-right">
                                <p className="text-sm font-medium">
                                    {user.name}
                                </p>
                                <p className="text-xs text-[#968A9F] dark:text-[#A69BAF]">
                                    Personal workspace
                                </p>
                            </div>

                            <div className="w-10 h-10 rounded-full bg-[#9B7BD3] text-white flex items-center justify-center font-semibold">
                                {user.name?.charAt(0)?.toUpperCase() || 'A'}
                            </div>

                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 text-sm text-[#E05A68] hover:text-white transition p-2 rounded-xl hover:bg-[#E05A68]"
                                title="Logout"
                            >
                                <LogOut size={17} />
                                <span className="hidden sm:inline">Logout</span>
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={() => navigate('/login')}
                            className="flex items-center gap-2 bg-[#9B7BD3] hover:bg-[#8968C4] text-white text-sm font-medium px-5 py-2.5 rounded-xl transition shadow-sm"
                        >
                            <span>Login</span>
                        </button>
                    )}

                </div>

            </header>

            {/* Main Content */}
            <main className="max-w-6xl mx-auto px-5 md:px-10 py-12 md:py-16">

                {/* Introduction */}
                <section className="max-w-2xl mx-auto text-center">

                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EAE3F7] dark:bg-[#292330] text-[#8968C4] dark:text-[#B69AE2] text-xs font-medium">
                        <Sparkles size={14} />
                        YOUR PERSONAL AI SPACE
                    </div>

                    <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mt-6 leading-tight">
                        A different mind for
                        <span className="text-[#9B7BD3]"> every curiosity.</span>
                    </h2>

                    <p className="text-sm md:text-base text-[#817687] dark:text-[#B6ADBF] leading-7 mt-5">
                        Meet your specialised AI companions. Whether you're
                        exploring new ideas, working towards a goal or simply
                        curious, there's an assistant ready to help.
                    </p>

                </section>

                {/* Assistant Cards */}
                <section className="mt-12 md:mt-16">

                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-semibold">
                                Meet your assistants
                            </h3>
                            <p className="text-xs text-[#968A9F] dark:text-[#A69BAF] mt-1">
                                Choose a space to begin your conversation.
                            </p>
                        </div>

                        <span className="text-xs text-[#968A9F] dark:text-[#B6ADBF] bg-white dark:bg-[#211E27] border border-[#EAE3E9] dark:border-[#38323F] rounded-full px-3 py-2">
                            06 assistants
                        </span>
                    </div>

                    {error && (
                        <div className="mb-5 p-4 rounded-xl bg-[#FBECEC] dark:bg-[#382328] border border-[#F0D4D4] dark:border-[#63343D] text-sm text-[#B45F65] dark:text-[#F08B96]">
                            {error}
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                        {assistants.map((assistant) => {
                            const Icon = assistant.icon
                            const isLoading = loadingAssistant === assistant.id
                            const isDisabled = loadingAssistant !== null

                            return (
                                <div
                                    key={assistant.id}
                                    className="group bg-white dark:bg-[#211E27] border border-[#EAE3E9] dark:border-[#38323F] rounded-[24px] p-6 hover:border-[#D9C8E9] dark:hover:border-[#9B7BD3] hover:shadow-[0_12px_35px_rgba(91,65,126,0.07)] transition-all duration-300 flex flex-col min-h-[260px]"
                                >

                                    <div className="flex items-start justify-between">

                                        <div
                                            className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isDark
                                                ? 'bg-[#302B38] text-[#B69AE2]'
                                                : ''
                                                }`}
                                            style={
                                                isDark
                                                    ? {}
                                                    : {
                                                        backgroundColor: assistant.background,
                                                        color: assistant.color,
                                                    }
                                            }
                                        >
                                            <Icon size={23} strokeWidth={1.8} />
                                        </div>

                                        <span
                                            className={`text-[11px] font-medium px-3 py-1.5 rounded-full ${isDark
                                                ? 'bg-[#302B38] text-[#B69AE2] border border-[#403849]'
                                                : ''
                                                }`}
                                            style={
                                                isDark
                                                    ? {}
                                                    : {
                                                        backgroundColor: assistant.background,
                                                        color: assistant.color,
                                                    }
                                            }
                                        >
                                            {assistant.personality}
                                        </span>

                                    </div>

                                    <div className="mt-6 flex-1">

                                        <h4 className="text-lg font-semibold tracking-tight">
                                            {assistant.name}
                                        </h4>

                                        <p className="text-sm text-[#817687] dark:text-[#B6ADBF] leading-6 mt-2">
                                            {assistant.description}
                                        </p>

                                    </div>

                                    <button
                                        onClick={() => handleSelectAssistant(assistant.id)}
                                        disabled={isDisabled}
                                        className="mt-6 w-full flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium bg-[#F7F5F2] dark:bg-[#302B38] text-[#5F536A] dark:text-[#E8E1EF] hover:bg-[#EAE3F7] dark:hover:bg-[#403849] hover:text-[#8968C4] dark:hover:text-[#B69AE2] disabled:opacity-60 disabled:cursor-not-allowed transition"
                                    >
                                        <span>
                                            {isLoading
                                                ? 'Starting conversation...'
                                                : 'Start conversation'}
                                        </span>

                                        {isLoading ? (
                                            <LoaderCircle size={17} className="animate-spin" />
                                        ) : (
                                            <ArrowUpRight size={17} />
                                        )}
                                    </button>

                                </div>
                            )
                        })}

                    </div>

                </section>

                {/* Footer */}
                <footer className="mt-16 pt-6 border-t border-[#EAE3E9] dark:border-[#38323F] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#AAA1AF] dark:text-[#817889]">
                    <p>Made for curious minds.</p>
                    <p>{user?.preferences?.chatbotName || 'Aether'} · Intelligence beyond conversation.</p>
                </footer>

            </main>

        </div>
    )
}

export default Assistants
