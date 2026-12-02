import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    Sparkles,
    Plus,
    ChevronDown,
    MessageSquare,
    Trash2,
    LogOut,
    PanelLeftClose,
    Settings,
} from 'lucide-react'

import assistantData from '../../data/assistantData'

const assistants = Object.values(assistantData)

function ConversationSidebar({
    conversations = [],
    activeConversationId,
    onSelectConversation,
    onNewConversation,
    onDeleteConversation,
    user,
    onLogout,
    onOpenSettings,
    isOpen,
    onClose,
    isCollapsed,
    onCollapse,
}) {
    const activeConversation = conversations.find(
        (conversation) => conversation._id === activeConversationId
    )

    const activeBotType = activeConversation?.botType

    const [expandedAssistants, setExpandedAssistants] = useState([])

    useEffect(() => {
        if (activeBotType) {
            setExpandedAssistants([activeBotType])
        }
    }, [activeBotType])

    const toggleAssistant = (assistantId) => {
        setExpandedAssistants((previous) =>
            previous.includes(assistantId)
                ? previous.filter((id) => id !== assistantId)
                : [...previous, assistantId]
        )
    }

    const getConversationTitle = (conversation) => {
        return conversation.title?.trim() || 'New Chat'
    }

    return (
        <>
            {/* Mobile Sidebar Overlay */}
            {isOpen && (
                <button
                    type="button"
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-[#302B38]/20 backdrop-blur-[2px] md:hidden"
                    aria-label="Close sidebar"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    fixed inset-y-0 left-0 z-50
                    w-[285px] shrink-0
                    bg-[#F0ECF5]
                    border-r border-[#E5DCEB]
                    flex flex-col
                    transform transition-transform duration-300
                        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                        ${isCollapsed
                        ? 'md:fixed md:-translate-x-full'
                        : 'md:static md:translate-x-0'
                    }                `}
            >
                {/* Branding */}
                <div className="px-5 pt-6 pb-5">

                    <div className="flex items-center justify-between">

                        <Link
                            to="/"
                            onClick={onClose}
                            className="flex items-center gap-3 group min-w-0"
                            title="Go to Aether home"
                        >
                            <div className="w-10 h-10 shrink-0 rounded-2xl bg-[#9B7BD3] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                                <span className="text-xl font-semibold">
                                    {(user?.preferences?.chatbotName || 'Aether').charAt(0).toUpperCase()}
                                </span>
                            </div>

                            <div className="min-w-0">
                                <h1 className="text-xl font-semibold text-[#302B38]">
                                    {user?.preferences?.chatbotName || 'Aether'}
                                </h1>
                                <p className="text-xs text-[#95899F] mt-0.5">
                                    Intelligence beyond conversation.
                                </p>
                            </div>
                        </Link>

                        <button
                            type="button"
                            onClick={onCollapse}
                            className="hidden md:flex p-2 rounded-lg text-[#968A9F] hover:bg-[#EAE3F7] hover:text-[#8968C4] transition"
                            title="Close sidebar"
                        >
                            <PanelLeftClose size={18} />
                        </button>

                        <button
                            type="button"
                            onClick={onCollapse}
                            className="md:hidden p-2 rounded-lg text-[#968A9F] hover:bg-[#EAE3F7] transition"
                            aria-label="Close sidebar"
                        >
                            <PanelLeftClose size={18} />
                        </button>

                    </div>

                    {/* New Conversation */}
                    <button
                        type="button"
                        onClick={() => {
                            onClose?.()
                            onNewConversation?.(activeBotType)
                        }}
                        className="mt-7 w-full flex items-center justify-center gap-2
                            !bg-[#9B7BD3] hover:!bg-[#8968C4]
                            active:!bg-[#8968C4] focus:!bg-[#9B7BD3]
                            focus-visible:outline-none focus-visible:ring-2
                            focus-visible:ring-[#B69AE2] focus-visible:ring-offset-2
                            focus-visible:ring-offset-[#17151B]
                            text-white rounded-xl py-3 text-sm font-medium
                            shadow-sm transition"
                    >
                        <Plus size={18} />
                        New conversation
                    </button>

                </div>

                {/* Conversation History */}
                <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-4 pb-5">

                    <div className="flex items-center justify-between px-2 mb-4">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#968A9F]">
                            Your conversations
                        </p>

                        <Sparkles size={14} className="text-[#B09ACD]" />
                    </div>

                    <div className="space-y-4">

                        {assistants.map((assistant) => {
                            const Icon = assistant.icon

                            const assistantConversations = conversations.filter(
                                (conversation) =>
                                    conversation.botType === assistant.id
                            )

                            const isExpanded = expandedAssistants.includes(
                                assistant.id
                            )

                            return (
                                <div key={assistant.id}>

                                    {/* Assistant Group Heading */}
                                    <div className="flex items-center gap-1">

                                        <button
                                            type="button"
                                            onClick={() => toggleAssistant(assistant.id)}
                                            className="flex-1 min-w-0 flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-[#EAE3F7] transition text-left"
                                        >
                                            <Icon
                                                size={17}
                                                style={{ color: assistant.color }}
                                                className="shrink-0"
                                            />

                                            <span className="flex-1 min-w-0 text-xs font-semibold text-[#554B60] truncate">
                                                {assistant.name}
                                            </span>

                                            <span className="text-[10px] text-[#A39AA9] tabular-nums">
                                                {assistantConversations.length}
                                            </span>

                                            <ChevronDown
                                                size={14}
                                                className={`shrink-0 text-[#A39AA9] transition-transform ${isExpanded ? '' : '-rotate-90'
                                                    }`}
                                            />
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => onNewConversation?.(assistant.id)}
                                            className="p-2 rounded-lg text-[#A39AA9] hover:bg-[#EAE3F7] hover:text-[#8968C4] transition"
                                            title={`New ${assistant.name} conversation`}
                                            aria-label={`New ${assistant.name} conversation`}
                                        >
                                            <Plus size={15} />
                                        </button>

                                    </div>

                                    {/* Assistant Conversations */}
                                    {isExpanded && (
                                        <div className="mt-1 ml-4 pl-3 border-l border-[#DDD3E6] space-y-1">

                                            {assistantConversations.length === 0 ? (
                                                <p className="px-2 py-2 text-[11px] text-[#AAA1AF]">
                                                    No conversations yet
                                                </p>
                                            ) : (
                                                assistantConversations.map((conversation) => {
                                                    const isActive =
                                                        conversation._id === activeConversationId

                                                    return (
                                                        <div
                                                            key={conversation._id}
                                                            className={`group flex items-center gap-1 rounded-lg transition ${isActive
                                                                ? 'bg-[#EAE3F7]'
                                                                : 'hover:bg-[#EAE3F7]/70'
                                                                }`}
                                                        >

                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    onSelectConversation?.(
                                                                        conversation._id
                                                                    )
                                                                    onClose?.()
                                                                }}
                                                                className={`flex-1 min-w-0 flex items-center gap-2 px-2 py-2.5 text-left text-xs transition ${isActive
                                                                    ? 'text-[#7659A8] font-semibold'
                                                                    : 'text-[#756B7D]'
                                                                    }`}
                                                            >
                                                                <MessageSquare
                                                                    size={13}
                                                                    className="shrink-0 opacity-70"
                                                                />

                                                                <span className="truncate">
                                                                    {getConversationTitle(conversation)}
                                                                </span>
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    onDeleteConversation?.(
                                                                        conversation._id
                                                                    )
                                                                }
                                                                className="shrink-0 p-2 mr-1 rounded-md text-[#B2A8B8] opacity-0 group-hover:opacity-100 hover:bg-[#F7E8E9] hover:text-[#B45F65] focus:opacity-100 transition"
                                                                title="Delete conversation"
                                                                aria-label={`Delete ${getConversationTitle(conversation)}`}
                                                            >
                                                                <Trash2 size={13} />
                                                            </button>

                                                        </div>
                                                    )
                                                })
                                            )}

                                        </div>
                                    )}

                                </div>
                            )
                        })}

                    </div>

                </div>

                {/* User Profile Footer */}
                <div className="shrink-0 border-t border-[#E5DCEB] p-4">

                    <div className="flex items-center gap-3">

                        <div className="w-10 h-10 shrink-0 rounded-full bg-[#9B7BD3] text-white flex items-center justify-center font-semibold">
                            {user?.name?.charAt(0)?.toUpperCase() || 'A'}
                        </div>

                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-[#302B38] truncate">
                                {user?.name || 'Aether User'}
                            </p>

                            <p className="text-xs text-[#968A9F] truncate">
                                {user?.email || 'Personal workspace'}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={onOpenSettings}
                            className="shrink-0 p-2 rounded-lg border-0 outline-none ring-0 text-[#968A9F] hover:bg-[#393342] hover:text-[#B69AE2] transition" title="Settings"
                            aria-label="Open settings"
                        >
                            <Settings size={17} />
                        </button>

                        <button
                            type="button"
                            onClick={onLogout}
                            className="shrink-0 p-2 rounded-lg border-0
                                text-[#E05A68] hover:bg-[#E05A68]
                                hover:text-white active:bg-[#C94858]
                                focus-visible:outline-none focus-visible:ring-2
                                focus-visible:ring-[#E05A68] transition"
                            title="Logout"
                            aria-label="Logout"
                        >
                            <LogOut size={17} />
                        </button>

                    </div>

                </div>

            </aside>
        </>
    )
}

export default ConversationSidebar
