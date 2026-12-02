import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
    Send,
    Menu,
    Sparkles,
    LoaderCircle,
    Plus,
    PanelLeftOpen,
    ThumbsUp,
    ThumbsDown,
} from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import API from '../api/axios'
import socket from '../api/socket'
import { useAuth } from '../context/AuthContext'
import assistantData from '../data/assistantData'
import ConversationSidebar from '../components/chat/ConversationSidebar'

const suggestedPrompts = {
    fitness: [
        'Create a beginner-friendly 3-day workout plan.',
        'How can I improve my stamina safely?',
        'Suggest a simple warm-up routine.',
        'How important is recovery after exercise?',
    ],
    health: [
        'How can I build a healthier sleep routine?',
        'What are some ways to manage everyday stress?',
        'Explain why hydration is important.',
        'What are some everyday wellness habits?',
    ],
    career: [
        'Help me prepare for a software developer interview.',
        'How can I improve my resume?',
        'Create a practical DSA study plan.',
        'What skills should I focus on as a fresher?',
    ],
    entertainment: [
        'Recommend a movie for tonight.',
        'Suggest some binge-worthy TV shows.',
        'What makes a movie truly memorable?',
        'Recommend some music for a relaxed evening.',
    ],
    diet: [
        'What does a balanced meal look like?',
        'Suggest some healthy breakfast ideas.',
        'How can I build consistent eating habits?',
        'Explain the role of protein in our diet.',
    ],
    books: [
        'Recommend a book for a beginner reader.',
        'Suggest some interesting mystery novels.',
        'Which books help improve communication skills?',
        'Recommend a short book I can finish this week.',
    ],
}

const normalizeMarkdown = (content = '') => {
    return content.replace(/\\([*_])/g, '$1')
}

// Append messages without adding duplicates
const appendUniqueMessages = (previousMessages, incomingMessages) => {
    const existingIds = new Set(
        previousMessages
            .map((message) => message._id)
            .filter(Boolean)
    )

    const newMessages = incomingMessages.filter(
        (message) => !message._id || !existingIds.has(message._id)
    )

    if (newMessages.length === 0) {
        return previousMessages
    }

    return [...previousMessages, ...newMessages]
}

function Chat() {
    const { conversationId } = useParams()
    const navigate = useNavigate()
    const { user, logout, updatePreferences } = useAuth()

    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
    const [message, setMessage] = useState('')
    const [messages, setMessages] = useState([])
    const [conversations, setConversations] = useState([])
    const [conversation, setConversation] = useState(null)

    const [loading, setLoading] = useState(true)
    const [sending, setSending] = useState(false)
    const [error, setError] = useState('')

    const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false)
    const [pendingBotType, setPendingBotType] = useState(null)
    const [selectedCategory, setSelectedCategory] = useState('casual')

    const [isSettingsOpen, setIsSettingsOpen] = useState(false)
    const [selectedTheme, setSelectedTheme] = useState('light')
    const [chatbotName, setChatbotName] = useState('Aether')
    const [savingSettings, setSavingSettings] = useState(false)
    const [settingsError, setSettingsError] = useState('')
    const [settingsSuccess, setSettingsSuccess] = useState('')

    // Sync settings with the logged-in user's preferences
    useEffect(() => {
        setSelectedTheme(user?.preferences?.theme || 'light')
        setChatbotName(user?.preferences?.chatbotName || 'Aether')
    }, [user])

    const messagesEndRef = useRef(null)

    const handleRateMessage = async (msg, feedback) => {
        if (!msg._id || !conversationId) return

        // Clicking the active rating again removes it
        const nextFeedback =
            msg.feedback === feedback ? null : feedback

        try {
            const response = await API.patch(
                `/conversations/${conversationId}/messages/${msg._id}/feedback`,
                { feedback: nextFeedback }
            )

            setMessages((previous) =>
                previous.map((item) =>
                    item._id === msg._id
                        ? {
                            ...item,
                            feedback: response.data.data.feedback,
                        }
                        : item
                )
            )
        } catch (err) {
            // Feedback errors are intentionally silent
        }
    }

    const assistant = conversation?.botType
        ? assistantData[conversation.botType]
        : null

    // Load the selected conversation and its messages
    useEffect(() => {
        let isMounted = true

        const loadConversation = async () => {
            setLoading(true)
            setError('')

            try {
                const conversationResponse = await API.get(
                    `/conversations/${conversationId}`
                )

                if (!isMounted) return

                const currentConversation =
                    conversationResponse.data.conversation

                if (!currentConversation?.botType ||
                    !assistantData[currentConversation.botType]) {
                    setConversation(currentConversation)
                    setMessages([])
                    setError(
                        'This is an older conversation. Please start a new chat with one of the Aether assistants.'
                    )
                    setLoading(false)
                    return
                }

                setConversation(currentConversation)

                const [messagesResult, conversationsResult] =
                    await Promise.allSettled([
                        API.get(`/conversations/${conversationId}/messages`),
                        API.get('/conversations'),
                    ])

                if (!isMounted) return

                if (messagesResult.status === 'fulfilled') {
                    setMessages(
                        messagesResult.value.data.messages || []
                    )
                } else {
                    setError('Unable to load this conversation’s messages.')
                }

                if (conversationsResult.status === 'fulfilled') {
                    setConversations(
                        conversationsResult.value.data.conversations || []
                    )
                }
            } catch (err) {
                if (!isMounted) return

                setError(
                    err.response?.data?.message ||
                    'Unable to open this conversation. Please try again.'
                )
            } finally {
                if (isMounted) setLoading(false)
            }
        }

        loadConversation()

        return () => {
            isMounted = false
        }
    }, [conversationId])

    // Keep the latest message visible
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'end',
        })
    }, [messages, sending])


    // Join and leave Socket.IO conversation rooms
    useEffect(() => {
        if (!conversationId) return

        // Join the room whenever the socket connects
        const handleConnect = () => {
            socket.emit('join_conversation', conversationId)
        }

        // Receive live messages from the backend
        const handleNewMessages = (data) => {
            if (data.conversationId !== conversationId) return

            setMessages((previous) =>
                appendUniqueMessages(previous, [
                    data.userMessage,
                    data.assistantMessage,
                ])
            )
        }

        // Handle errors from the backend
        const handleSocketError = (data) => {
            setError(
                data.message || 'Unable to connect to this conversation.'
            )
        }

        socket.on('connect', handleConnect)
        socket.on('new_messages', handleNewMessages)
        socket.on('socket_error', handleSocketError)

        // Join immediately if already connected
        if (socket.connected) {
            handleConnect()
        }

        // Clean up when switching conversations or leaving the page
        return () => {
            if (socket.connected) {
                socket.emit('leave_conversation', conversationId)
            }

            socket.off('connect', handleConnect)
            socket.off('new_messages', handleNewMessages)
            socket.off('socket_error', handleSocketError)
        }
    }, [conversationId])

    // Open the category selection modal
    const handleNewConversation = (botType) => {
        if (!botType) {
            navigate('/')
            return
        }

        setPendingBotType(botType)
        setSelectedCategory('casual')
        setIsCategoryModalOpen(true)
        setIsSidebarOpen(false)
    }

    // Create a conversation with the selected category
    const createNewConversation = async (
        botType,
        category = 'casual'
    ) => {
        try {
            const response = await API.post('/conversations', {
                botType,
                category,
            })

            const newConversation = response.data.conversation

            setConversations((previous) => [
                newConversation,
                ...previous,
            ])

            setIsCategoryModalOpen(false)
            setPendingBotType(null)
            navigate(`/chat/${newConversation._id}`)
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to create a new conversation.'
            )
        }
    }

    // Select an existing conversation
    const handleSelectConversation = (id) => {
        setIsSidebarOpen(false)
        navigate(`/chat/${id}`)
    }

    // Delete a conversation
    const handleDeleteConversation = async (id) => {
        try {
            await API.delete(`/conversations/${id}`)

            setConversations((previous) =>
                previous.filter((item) => item._id !== id)
            )

            if (id === conversationId) {
                const nextConversation = conversations.find(
                    (item) =>
                        item._id !== id &&
                        item.botType === conversation?.botType
                )

                if (nextConversation) {
                    navigate(`/chat/${nextConversation._id}`)
                } else if (conversation?.botType) {
                    await createNewConversation(
                        conversation.botType,
                        conversation.category || 'casual'
                    )
                } else {
                    navigate('/')
                }
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to delete this conversation.'
            )
        }
    }

    // Send a message to the selected assistant
    const handleSendMessage = async () => {
        const trimmedMessage = message.trim()

        if (!trimmedMessage || sending || !assistant) return

        setMessage('')
        setSending(true)
        setError('')

        try {
            const response = await API.post(
                `/conversations/${conversationId}/chat`,
                { message: trimmedMessage }
            )

            const result = response.data

            // Domain guardrail response: these prompts are not saved
            if (result.handled) {
                setMessages((previous) => [
                    ...previous,
                    {
                        role: 'assistant',
                        content: result.message,
                        temporary: true,
                    },
                ])
                return
            }

            // Successful user and assistant messages
            if (result.data?.userMessage && result.data?.assistantMessage) {
                setMessages((previous) =>
                    appendUniqueMessages(previous, [
                        result.data.userMessage,
                        result.data.assistantMessage,
                    ])
                )

                // Refresh conversation list because its updatedAt changed
                const conversationsResponse = await API.get('/conversations')

                setConversations(
                    conversationsResponse.data.conversations || []
                )
            }
        } catch (err) {
            const savedUserMessage =
                err.response?.data?.userMessage

            if (savedUserMessage) {
                setMessages((previous) => [
                    ...previous,
                    savedUserMessage,
                ])
            }

            let errorMessage

            if (!err.response) {
                errorMessage =
                    'Unable to connect to Aether. Please check your internet connection and try again.'
            } else if (err.response.status === 504) {
                errorMessage =
                    err.response.data?.message ||
                    'The request took too long. Please try again.'
            } else if (err.response.status === 503) {
                errorMessage =
                    err.response.data?.message ||
                    'The AI service is temporarily unavailable. Please try again shortly.'
            } else if (err.response.status === 502) {
                errorMessage =
                    err.response.data?.message ||
                    'Unable to generate an AI response. Please try again.'
            } else {
                errorMessage =
                    err.response.data?.message ||
                    'Something went wrong while generating the response. Please try again.'
            }

            setError(errorMessage)
        } finally {
            setSending(false)
        }
    }

    // Open settings with the user's current preferences
    const handleOpenSettings = () => {
        setSelectedTheme(user?.preferences?.theme || 'light')
        setChatbotName(user?.preferences?.chatbotName || 'Aether')
        setSettingsError('')
        setSettingsSuccess('')
        setIsSettingsOpen(true)
    }

    // Save user preferences
    const handleSaveSettings = async () => {
        const trimmedName = chatbotName.trim()

        if (!trimmedName) {
            setSettingsError('Chatbot name cannot be empty.')
            return
        }

        if (trimmedName.length > 30) {
            setSettingsError('Chatbot name cannot exceed 30 characters.')
            return
        }

        try {
            setSavingSettings(true)
            setSettingsError('')
            setSettingsSuccess('')

            await updatePreferences({
                theme: selectedTheme,
                chatbotName: trimmedName,
            })

            setSettingsSuccess('Your preferences have been saved!')
            setIsSettingsOpen(false)
        } catch (err) {
            setSettingsError(
                err.response?.data?.message ||
                'Unable to save your preferences.'
            )
        } finally {
            setSavingSettings(false)
        }
    }

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    const handlePromptClick = (prompt) => {
        setMessage(prompt)
    }

    const AssistantIcon = assistant?.icon

    return (
        <div className="aether-chat-shell h-screen overflow-hidden bg-[#F7F5F2] text-[#302B38] flex">
            {/* Conversation Sidebar */}
            <ConversationSidebar
                conversations={conversations}
                activeConversationId={conversationId}
                onSelectConversation={handleSelectConversation}
                onNewConversation={handleNewConversation}
                onDeleteConversation={handleDeleteConversation}
                user={user}
                onLogout={handleLogout}
                onOpenSettings={handleOpenSettings}
                isOpen={isSidebarOpen}
                isCollapsed={isSidebarCollapsed}
                onClose={() => setIsSidebarOpen(false)}
                onCollapse={() => setIsSidebarCollapsed(true)}
            />

            {/* Main Workspace */}
            <main className="flex-1 min-w-0 flex flex-col h-screen min-h-0 overflow-hidden">

                {/* Top Bar */}
                <header className="h-[72px] shrink-0 border-b border-[#EAE3E9] flex items-center justify-between gap-3 px-4 md:px-8 bg-[#F7F5F2]/90">

                    <div className="flex items-center gap-3 min-w-0">

                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="md:hidden p-2 rounded-lg text-[#8968C4] hover:bg-[#EAE3F7] transition"
                            aria-label="Open sidebar"
                        >
                            <Menu size={21} />
                        </button>

                        {isSidebarCollapsed && (
                            <button
                                onClick={() => setIsSidebarCollapsed(false)}
                                className="hidden md:flex mr-3 p-2 rounded-lg text-[#8968C4] hover:bg-[#EAE3F7] transition"
                                aria-label="Open sidebar"
                                title="Open sidebar"
                            >
                                <PanelLeftOpen size={20} />
                            </button>
                        )}

                        {assistant && AssistantIcon ? (
                            <div
                                className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center"
                                style={{
                                    backgroundColor: assistant.background,
                                    color: assistant.color,
                                }}
                            >
                                <AssistantIcon size={20} />
                            </div>
                        ) : (
                            <div className="w-10 h-10 shrink-0 rounded-xl bg-[#EAE3F7] text-[#8968C4] flex items-center justify-center">
                                <Sparkles size={20} />
                            </div>
                        )}

                        <div className="min-w-0">
                            <p className="text-sm font-semibold truncate">
                                {assistant?.name || 'Aether'}
                            </p>
                            <p className="text-xs text-[#9A919F] mt-1 truncate">
                                {assistant?.personality || 'Your AI space'}
                            </p>
                        </div>

                    </div>

                    <div className="w-10 h-10 shrink-0 rounded-full bg-[#9B7BD3] text-white flex items-center justify-center font-semibold">
                        {user?.name?.charAt(0)?.toUpperCase() || 'A'}
                    </div>

                </header>

                {/* Chat Content */}
                <section
                    className={`flex-1 min-h-0 flex flex-col px-4 md:px-6 py-8 ${messages.length === 0
                        ? 'overflow-hidden'
                        : 'overflow-y-auto'
                        }`}
                >

                    {loading ? (
                        <div className="flex-1 flex flex-col items-center justify-center gap-3 text-[#8B8292]">
                            <LoaderCircle
                                size={28}
                                className="animate-spin text-[#9B7BD3]"
                            />
                            <p className="text-sm">
                                Opening your conversation...
                            </p>
                        </div>
                    ) : error && !conversation ? (
                        <div className="flex-1 flex flex-col items-center justify-center text-center">
                            <div className="w-14 h-14 rounded-2xl bg-[#F8E9EE] text-[#C77F91] flex items-center justify-center text-2xl">
                                !
                            </div>
                            <p className="mt-4 text-sm text-[#817687] max-w-md">
                                {error}
                            </p>
                            <button
                                onClick={() => navigate('/')}
                                className="mt-5 px-5 py-2.5 rounded-xl bg-[#9B7BD3] text-white text-sm font-medium hover:bg-[#8968C4] transition"
                            >
                                Choose an assistant
                            </button>
                        </div>
                    ) : error && !assistant ? (
                        <div className="flex-1 flex flex-col items-center justify-center text-center">
                            <p className="text-sm text-[#817687] max-w-md">
                                {error}
                            </p>
                            <button
                                onClick={() => navigate('/')}
                                className="mt-5 px-5 py-2.5 rounded-xl bg-[#9B7BD3] text-white text-sm font-medium hover:bg-[#8968C4] transition"
                            >
                                Choose an assistant
                            </button>
                        </div>
                    ) : messages.length === 0 ? (

                        /* Assistant Welcome Screen */
                        <div className="flex-1 flex flex-col items-center justify-center">

                            <div className="max-w-4xl w-full flex flex-col items-center text-center">

                                <div
                                    className="w-[76px] h-[76px] rounded-[26px] flex items-center justify-center shadow-sm"
                                    style={{
                                        background: `linear-gradient(135deg, ${assistant?.background}, #FFFFFF)`,
                                        color: assistant?.color,
                                    }}
                                >
                                    {AssistantIcon && (
                                        <AssistantIcon size={34} />
                                    )}
                                </div>

                                <p className="text-sm font-medium mt-6"
                                    style={{ color: assistant?.color }}
                                >
                                    {assistant?.personality}
                                </p>

                                <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mt-2">
                                    Hello, I'm {assistant?.name}.
                                </h2>

                                <p className="text-[#817687] text-sm md:text-base mt-3 max-w-lg leading-7">
                                    {assistant?.description}
                                </p>

                                <p className="text-[#A198A6] text-sm mt-2">
                                    What would you like to explore today?
                                </p>

                                {/* Assistant-specific prompts */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mt-9">

                                    {(suggestedPrompts[assistant?.id] || []).map(
                                        (prompt, index) => (
                                            <button
                                                key={index}
                                                onClick={() => handlePromptClick(prompt)}
                                                className="text-left bg-white/70 border border-[#E8DFEB] hover:border-[#C9B4E3] hover:bg-white rounded-2xl p-4 transition"
                                            >
                                                <Sparkles
                                                    size={17}
                                                    style={{ color: assistant?.color }}
                                                />
                                                <p className="text-sm font-medium mt-3 leading-6">
                                                    {prompt}
                                                </p>
                                            </button>
                                        )
                                    )}

                                </div>

                            </div>

                        </div>

                    ) : (

                        /* Conversation Messages */
                        <div className="w-full max-w-4xl mx-auto flex flex-col gap-6">

                            {messages.map((msg, index) => {
                                const isUser = msg.role === 'user'

                                return (
                                    <div
                                        key={msg._id || `message-${index}`}
                                        className={`flex ${isUser ? 'justify-end' : 'justify-start'
                                            }`}
                                    >

                                        {isUser ? (
                                            /* User Message */
                                            <div className="max-w-[85%] bg-[#9B7BD3] border border-[#9B7BD3] text-white rounded-2xl rounded-br-md px-5 py-3.5 text-sm leading-7 break-words whitespace-pre-wrap">
                                                {msg.content}
                                            </div>
                                        ) : (
                                            /* Assistant Message */
                                            <div className="max-w-[90%] flex items-start gap-3">

                                                <div
                                                    className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center"
                                                    style={{
                                                        backgroundColor: assistant?.background,
                                                        color: assistant?.color,
                                                    }}
                                                >
                                                    {AssistantIcon && (
                                                        <AssistantIcon size={19} />
                                                    )}
                                                </div>

                                                <div className="text-sm text-[#302B38] leading-7 break-words pt-1 min-w-0">
                                                    <ReactMarkdown
                                                        remarkPlugins={[remarkGfm]}
                                                        components={{
                                                            h1: ({ children }) => (
                                                                <h1 className="text-2xl font-bold mt-6 mb-3">
                                                                    {children}
                                                                </h1>
                                                            ),
                                                            h2: ({ children }) => (
                                                                <h2 className="text-xl font-bold mt-5 mb-3">
                                                                    {children}
                                                                </h2>
                                                            ),
                                                            h3: ({ children }) => (
                                                                <h3 className="text-lg font-bold mt-4 mb-2">
                                                                    {children}
                                                                </h3>
                                                            ),
                                                            p: ({ children }) => (
                                                                <p className="mb-3 last:mb-0">
                                                                    {children}
                                                                </p>
                                                            ),
                                                            strong: ({ children }) => (
                                                                <strong className="font-bold text-[#302B38]">
                                                                    {children}
                                                                </strong>
                                                            ),
                                                            ul: ({ children }) => (
                                                                <ul className="list-disc pl-6 mb-4 space-y-2">
                                                                    {children}
                                                                </ul>
                                                            ),
                                                            ol: ({ children }) => (
                                                                <ol className="list-decimal pl-6 mb-4 space-y-2">
                                                                    {children}
                                                                </ol>
                                                            ),
                                                            li: ({ children }) => (
                                                                <li className="pl-1">
                                                                    {children}
                                                                </li>
                                                            ),
                                                            hr: () => (
                                                                <hr className="my-5 border-[#E8DFEB]" />
                                                            ),
                                                            blockquote: ({ children }) => (
                                                                <blockquote className="border-l-4 border-[#D9C8E9] pl-4 my-4 text-[#817687]">
                                                                    {children}
                                                                </blockquote>
                                                            ),
                                                            code: ({ children }) => (
                                                                <code className="bg-[#F0ECF5] text-[#8968C4] rounded px-1.5 py-0.5 text-[13px]">
                                                                    {children}
                                                                </code>
                                                            ),
                                                        }}
                                                    >
                                                        {normalizeMarkdown(msg.content)}

                                                    </ReactMarkdown>

                                                    {/* AI Response Feedback */}
                                                    {!msg.temporary && msg._id && (
                                                        <div className="flex items-center gap-2 mt-3">
                                                            <span className="text-xs text-[#A198A6]">
                                                                Was this helpful?
                                                            </span>

                                                            <button
                                                                type="button"
                                                                onClick={() => handleRateMessage(msg, 'helpful')}
                                                                title="Helpful"
                                                                aria-label="Mark response as helpful"
                                                                aria-pressed={msg.feedback === 'helpful'}
                                                                className={`p-1.5 rounded-lg border-0 outline-none transition ${msg.feedback === 'helpful'
                                                                    ? 'text-[#9B7BD3]'
                                                                    : 'text-[#A198A6] hover:text-[#9B7BD3]'
                                                                    }`}
                                                            >
                                                                <ThumbsUp
                                                                    size={17}
                                                                    strokeWidth={msg.feedback === 'helpful' ? 2.5 : 1.8}
                                                                    fill={msg.feedback === 'helpful' ? 'currentColor' : 'none'}
                                                                />
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() => handleRateMessage(msg, 'not_helpful')}
                                                                title="Not helpful"
                                                                aria-label="Mark response as not helpful"
                                                                aria-pressed={msg.feedback === 'not_helpful'}
                                                                className={`p-1.5 rounded-lg border-0 outline-none transition ${msg.feedback === 'not_helpful'
                                                                    ? 'text-[#E05A68]'
                                                                    : 'text-[#A198A6] hover:text-[#E05A68]'
                                                                    }`}
                                                            >
                                                                <ThumbsDown
                                                                    size={17}
                                                                    strokeWidth={msg.feedback === 'not_helpful' ? 2.5 : 1.8}
                                                                    fill={msg.feedback === 'not_helpful' ? 'currentColor' : 'none'}
                                                                />
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                        )}

                                    </div>
                                )
                            })}

                            {sending && (
                                <div className="flex items-start gap-3">
                                    <div
                                        className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center"
                                        style={{
                                            backgroundColor: assistant?.background,
                                            color: assistant?.color,
                                        }}
                                    >
                                        {AssistantIcon && (
                                            <AssistantIcon size={19} />
                                        )}
                                    </div>

                                    <div className="flex items-center gap-2 pt-2 text-sm text-[#968A9F]">
                                        <LoaderCircle
                                            size={16}
                                            className="animate-spin"
                                        />
                                        {assistant?.name} is thinking...
                                    </div>
                                </div>
                            )}

                            <div ref={messagesEndRef} />

                        </div>
                    )}

                    {/* Inline Error */}
                    {error && conversation && assistant && (
                        <div className="max-w-3xl w-full mx-auto mt-5 px-4 py-3 rounded-xl bg-[#F8E9EE] border border-[#EFD5DE] text-sm text-[#A65F75]">
                            {error}
                        </div>
                    )}

                </section>

                {/* Message Composer */}
                <div className="px-4 md:px-6 pb-5">

                    <div className="max-w-4xl w-full mx-auto bg-white border border-[#E8DFEB] rounded-2xl shadow-sm px-3 py-2 flex items-end gap-2">

                        <button
                            type="button"
                            disabled
                            title="Attachments coming soon"
                            className="w-9 h-9 shrink-0 flex items-center justify-center text-[#C4B9CC] rounded-xl cursor-not-allowed"
                            aria-label="Attachments coming soon"
                        >
                            <Plus size={21} />
                        </button>

                        <textarea
                            placeholder={
                                assistant
                                    ? `Message ${assistant.name}...`
                                    : 'Ask Aether anything...'
                            }
                            value={message}
                            disabled={loading || !assistant || sending}
                            onChange={(event) => setMessage(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter' && !event.shiftKey) {
                                    event.preventDefault()
                                    handleSendMessage()
                                }
                            }}
                            rows={Math.min(
                                5,
                                Math.max(
                                    1,
                                    message.split('\n').length,
                                    Math.ceil(message.length / 65)
                                )
                            )}
                            className="flex-1 min-w-0 min-h-[40px] max-h-40 resize-none overflow-y-auto outline-none text-sm text-[#302B38] placeholder:text-[#AAA1AF] bg-transparent py-3 disabled:opacity-50"
                        />

                        <button
                            type="button"
                            onClick={handleSendMessage}
                            disabled={!message.trim() || sending || !assistant || loading}
                            className="w-10 h-10 shrink-0 flex items-center justify-center bg-[#9B7BD3] hover:bg-[#8968C4] disabled:bg-[#9B7BD3] disabled:opacity-90 disabled:cursor-not-allowed text-white rounded-xl transition"
                            aria-label="Send message"
                        >
                            {sending ? (
                                <LoaderCircle size={18} className="animate-spin" />
                            ) : (
                                <Send size={17} />
                            )}
                        </button>

                    </div>

                    <p className="text-center text-[11px] text-[#AAA1AF] mt-2">
                        Aether can make mistakes. Verify important information.
                    </p>

                </div>

            </main>

            {/* Settings Modal */}
            {isSettingsOpen && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center bg-[#302B38]/40 backdrop-blur-sm p-4">
                    <div className="w-full max-w-md rounded-3xl border border-[#E5DCEB] bg-[#F7F5F2] p-6 shadow-2xl">

                        {/* Header */}
                        <div className="flex items-start justify-between mb-6">
                            <div>
                                <h2 className="text-xl font-semibold text-[#302B38]">
                                    Settings
                                </h2>
                                <p className="text-sm text-[#817989] mt-1">
                                    Personalize your Aether experience.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setIsSettingsOpen(false)}
                                className="p-2 rounded-xl text-[#817989] hover:bg-[#EAE3F7] transition"
                                aria-label="Close settings"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Appearance */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-[#302B38] mb-3">
                                Appearance
                            </label>

                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    type="button"
                                    onClick={() => setSelectedTheme('light')}
                                    className={`rounded-xl border p-4 text-sm font-medium transition ${selectedTheme === 'light'
                                        ? 'border-[#9B7BD3] bg-[#EAE3F7] text-[#8968C4]'
                                        : 'border-[#E5DCEB] bg-white text-[#817989] hover:border-[#C9B8DF]'
                                        }`}
                                >
                                    ☀️ Light
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setSelectedTheme('dark')}
                                    className={`rounded-xl border p-4 text-sm font-medium transition ${selectedTheme === 'dark'
                                        ? 'border-[#9B7BD3] bg-[#EAE3F7] text-[#8968C4]'
                                        : 'border-[#E5DCEB] bg-white text-[#817989] hover:border-[#C9B8DF]'
                                        }`}
                                >
                                    🌙 Dark
                                </button>
                            </div>
                        </div>

                        {/* Chatbot Name */}
                        <div className="mb-6">
                            <label
                                htmlFor="chatbotName"
                                className="block text-sm font-medium text-[#302B38] mb-2"
                            >
                                Chatbot name
                            </label>

                            <input
                                id="chatbotName"
                                type="text"
                                value={chatbotName}
                                onChange={(e) => setChatbotName(e.target.value)}
                                maxLength={30}
                                placeholder="Enter chatbot name"
                                className="w-full rounded-xl border border-[#E5DCEB] bg-white px-4 py-3 text-sm text-[#302B38] outline-none transition focus:border-[#9B7BD3] focus:ring-2 focus:ring-[#9B7BD3]/20"
                            />

                            <p className="text-xs text-[#817989] text-right mt-1">
                                {chatbotName.length}/30 characters
                            </p>
                        </div>

                        {/* Feedback */}
                        {settingsError && (
                            <p className="text-sm text-red-500 mb-3">
                                {settingsError}
                            </p>
                        )}

                        {settingsSuccess && (
                            <p className="text-sm text-green-600 mb-3">
                                {settingsSuccess}
                            </p>
                        )}

                        {/* Actions */}
                        <div className="flex justify-end gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => {
                                    setSelectedTheme(user?.preferences?.theme || 'light')
                                    setChatbotName(user?.preferences?.chatbotName || 'Aether')
                                    setSettingsError('')
                                    setSettingsSuccess('')
                                    setIsSettingsOpen(false)
                                }}
                                disabled={savingSettings}
                                className="rounded-xl px-5 py-2.5 text-sm font-medium text-[#817989] hover:bg-[#EAE3F7] transition disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={handleSaveSettings}
                                disabled={savingSettings}
                                className="rounded-xl bg-[#8968C4] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#7855B5] transition disabled:opacity-60"
                            >
                                {savingSettings ? 'Saving...' : 'Save changes'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Conversation Category Modal */}
            {isCategoryModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#302B38]/40 backdrop-blur-sm p-4">
                    <div className="w-full max-w-md rounded-3xl border border-[#E5DCEB] bg-[#F7F5F2] p-6 shadow-2xl">

                        {/* Modal Header */}
                        <div className="mb-6 flex items-start justify-between">
                            <div>
                                <h2 className="text-xl font-semibold text-[#302B38]">
                                    Choose your conversation style
                                </h2>

                                <p className="mt-2 text-sm text-[#817989]">
                                    Select how you would like your AI assistant to communicate.
                                </p>
                            </div>

                            <button
                                onClick={() => {
                                    setIsCategoryModalOpen(false)
                                    setPendingBotType(null)
                                    setError('')
                                }}
                                className="rounded-full p-2 text-[#817989] transition hover:bg-[#EAE3F7] hover:text-[#302B38]"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Category Options */}
                        <div className="space-y-3">

                            {/* Casual */}
                            <button
                                onClick={() => setSelectedCategory('casual')}
                                className={`w-full rounded-2xl border p-4 text-left transition ${selectedCategory === 'casual'
                                    ? 'border-[#9B7BD3] bg-[#EAE3F7]'
                                    : 'border-[#E5DCEB] bg-white hover:border-[#C7B4DF]'
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="font-semibold text-[#302B38]">
                                            Casual
                                        </h3>
                                        <p className="mt-1 text-sm text-[#817989]">
                                            Friendly, relaxed and conversational.
                                        </p>
                                    </div>

                                    <span className="text-lg">💬</span>
                                </div>
                            </button>

                            {/* Professional */}
                            <button
                                onClick={() => setSelectedCategory('professional')}
                                className={`w-full rounded-2xl border p-4 text-left transition ${selectedCategory === 'professional'
                                    ? 'border-[#9B7BD3] bg-[#EAE3F7]'
                                    : 'border-[#E5DCEB] bg-white hover:border-[#C7B4DF]'
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="font-semibold text-[#302B38]">
                                            Professional
                                        </h3>
                                        <p className="mt-1 text-sm text-[#817989]">
                                            Clear, structured and formal responses.
                                        </p>
                                    </div>

                                    <span className="text-lg">💼</span>
                                </div>
                            </button>

                            {/* Creative */}
                            <button
                                onClick={() => setSelectedCategory('creative')}
                                className={`w-full rounded-2xl border p-4 text-left transition ${selectedCategory === 'creative'
                                    ? 'border-[#9B7BD3] bg-[#EAE3F7]'
                                    : 'border-[#E5DCEB] bg-white hover:border-[#C7B4DF]'
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="font-semibold text-[#302B38]">
                                            Creative
                                        </h3>
                                        <p className="mt-1 text-sm text-[#817989]">
                                            Expressive, imaginative and engaging.
                                        </p>
                                    </div>

                                    <span className="text-lg">🎨</span>
                                </div>
                            </button>

                        </div>

                        {/* Error Message */}
                        {error && (
                            <p className="mt-4 text-sm text-red-500">
                                {error}
                            </p>
                        )}

                        {/* Modal Actions */}
                        <div className="mt-6 flex gap-3">
                            <button
                                onClick={() => {
                                    setIsCategoryModalOpen(false)
                                    setPendingBotType(null)
                                    setError('')
                                }}
                                className="flex-1 rounded-xl border border-[#E5DCEB] px-4 py-3 text-sm font-medium text-[#665D70] transition hover:bg-[#F0ECF5]"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() =>
                                    createNewConversation(
                                        pendingBotType,
                                        selectedCategory
                                    )
                                }
                                disabled={!pendingBotType}
                                className="flex-1 rounded-xl bg-[#9B7BD3] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#8968C4] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Create conversation
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    )
}

export default Chat
