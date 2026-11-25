import { useState } from 'react'

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])

  const handleSendMessage = () => {
    const trimmedMessage = message.trim()

    if (!trimmedMessage) return

    const newMessage = {
      role: 'user',
      content: trimmedMessage,
    }

    setMessages((prevMessages) => [
      ...prevMessages,
      newMessage,
    ])
    setMessage('')
  }



  return (
    <div className="min-h-screen bg-[#F7F5F2] text-[#302B38] flex">

      {/* Conversation Sidebar */}
      <aside
        className={`
        fixed inset-y-0 left-0 z-40
        w-[280px] shrink-0
        bg-[#F0ECF5] border-r border-[#E5DCEB]
        p-5 flex flex-col
        transform transition-transform duration-300
        md:static md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
       `}
      >
        <div className="flex items-center gap-3">

          <div className="w-10 h-10 shrink-0 rounded-2xl bg-[#9B7BD3] text-white flex items-center justify-center font-bold text-xl">
            A
          </div>

          <div>
            <h1 className="text-xl font-semibold tracking-tight">
              Aether
            </h1>

            <p className="text-xs text-[#8B8292] mt-1">
              Intelligence beyond conversation.
            </p>
          </div>

        </div>

        <button className="mt-8 w-full flex items-center justify-center gap-2 bg-[#9B7BD3] hover:bg-[#8968C4] text-white rounded-xl py-3 text-sm font-medium transition">
          <span className="text-lg">+</span>
          New conversation
        </button>

        <div className="mt-9">

          <p className="text-xs font-semibold uppercase tracking-wider text-[#968A9F]">
            Your conversations
          </p>

          <div className="mt-5 text-sm text-[#A39AA9] text-center py-8">
            Your chat history will appear here.
          </div>

        </div>

        {/* Sidebar Footer */}
        <div className="mt-auto pt-5 border-t border-[#E5DCEB]">

          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#EAE3F7] transition cursor-pointer">

            <div className="w-9 h-9 rounded-full bg-[#D9C8E9] text-[#7659A8] flex items-center justify-center font-semibold">
              A
            </div>

            <div>
              <p className="text-sm font-medium text-[#302B38]">
                Aether User
              </p>

              <p className="text-xs text-[#968A9F]">
                Personal workspace
              </p>
            </div>

          </div>

        </div>

      </aside>

      {isSidebarOpen && (
        <button
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-[#302B38]/20 backdrop-blur-[2px] md:hidden"
          aria-label="Close sidebar"
        />
      )}

      {/* Main Chat Workspace */}
      <main className="flex-1 min-w-0 flex flex-col">

        {/* Top Bar */}

        <header className="h-[72px] shrink-0 border-b border-[#EAE3E9] flex items-center justify-between gap-3 px-4 md:px-8">

          <div className="flex items-center min-w-0">

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden mr-3 p-2 rounded-lg text-[#8968C4] hover:bg-[#EAE3F7] transition"
              aria-label="Open sidebar"
            >
              ☰
            </button>

            <div>
              <p className="text-sm font-medium">
                Your AI space
              </p>
              <p className="text-xs text-[#9A919F] mt-1">
                A fresh perspective starts here.
              </p>
            </div>

          </div>

          <div className="w-10 h-10 shrink-0 rounded-full bg-[#EAE3F7] text-[#8968C4] flex items-center justify-center font-semibold">
            A
          </div>

        </header>


        {/* Welcome Area */}
        <section className="flex-1 min-h-0 flex flex-col px-4 md:px-6 py-8 overflow-y-auto">

          {messages.length === 0 ? (

            /* Welcome Screen */
            <div className="flex-1 flex flex-col items-center justify-center">

              <div className="max-w-2xl w-full flex flex-col items-center text-center">

                {/* Aether Emblem */}
                <div className="w-[72px] h-[72px] rounded-[26px] bg-gradient-to-br from-[#EAE3F7] to-[#D9C8E9] flex items-center justify-center text-[#8968C4] text-4xl shadow-sm">
                  ✦
                </div>

                <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mt-7">
                  A little curiosity goes a long way.
                </h2>

                <p className="text-[#817687] text-sm md:text-base mt-3">
                  I'm Aether, your space to think, explore and create.
                </p>

                <p className="text-[#A198A6] text-sm mt-2">
                  What's on your mind today?
                </p>

                {/* Suggested Prompts */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mt-10">

                  <button
                    onClick={() => setMessage('Can you explain a complex topic in simple terms?')}
                    className="text-left bg-white/70 border border-[#E8DFEB] hover:border-[#C9B4E3] hover:bg-white rounded-2xl p-4 transition"
                  >
                    <span className="text-[#9B7BD3] text-lg">✧</span>
                    <p className="text-sm font-medium mt-3">
                      Explain something
                    </p>
                    <p className="text-xs text-[#968A9F] mt-1">
                      Make complex topics easier to understand.
                    </p>
                  </button>

                  <button
                    onClick={() => setMessage('Help me brainstorm some creative ideas.')}
                    className="text-left bg-white/70 border border-[#E8DFEB] hover:border-[#C9B4E3] hover:bg-white rounded-2xl p-4 transition"
                  >
                    <span className="text-[#C18DAB] text-lg">♡</span>
                    <p className="text-sm font-medium mt-3">
                      Brainstorm ideas
                    </p>
                    <p className="text-xs text-[#968A9F] mt-1">
                      Turn random thoughts into possibilities.
                    </p>
                  </button>

                  <button
                    onClick={() => setMessage('Help me write or debug some code.')}
                    className="text-left bg-white/70 border border-[#E8DFEB] hover:border-[#C9B4E3] hover:bg-white rounded-2xl p-4 transition"
                  >
                    <span className="text-[#9B7BD3] text-lg">⌘</span>
                    <p className="text-sm font-medium mt-3">
                      Help me with code
                    </p>
                    <p className="text-xs text-[#968A9F] mt-1">
                      Debug, build and learn something new.
                    </p>
                  </button>

                  <button
                    onClick={() => setMessage('Help me write something.')}
                    className="text-left bg-white/70 border border-[#E8DFEB] hover:border-[#C9B4E3] hover:bg-white rounded-2xl p-4 transition"
                  >
                    <span className="text-[#C18DAB] text-lg">✎</span>
                    <p className="text-sm font-medium mt-3">
                      Write something
                    </p>
                    <p className="text-xs text-[#968A9F] mt-1">
                      Shape your thoughts into words.
                    </p>
                  </button>

                </div>

              </div>

            </div>

          ) : (

            /* Conversation Messages */
            <div className="w-full max-w-3xl mx-auto flex flex-col gap-6">

              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                >

                  {msg.role === 'user' ? (

                    <div className="max-w-[85%] bg-[#EAE3F7] text-[#302B38] rounded-2xl rounded-br-md px-5 py-3.5 text-sm leading-7 whitespace-pre-wrap break-words">
                      {msg.content}
                    </div>

                  ) : (

                    <div className="max-w-[90%] flex items-start gap-3">

                      <div className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br from-[#EAE3F7] to-[#D9C8E9] text-[#8968C4] flex items-center justify-center text-lg">
                        ✦
                      </div>

                      <div className="text-sm text-[#302B38] leading-7 whitespace-pre-wrap break-words pt-1">
                        {msg.content}
                      </div>

                    </div>

                  )}

                </div>
              ))}

            </div>

          )}

        </section>

        {/* Message Composer */}
        <div className="px-4 md:px-6 pb-5">

          <div className="max-w-2xl w-full mx-auto bg-white border border-[#E8DFEB] rounded-2xl shadow-sm px-3 py-2 flex items-center gap-2">

            {/* Attachment Button */}
            <button
              type="button"
              className="w-9 h-9 shrink-0 flex items-center justify-center text-[#9B7BD3] hover:bg-[#F5F0FA] rounded-xl transition text-xl"
              aria-label="Add attachment"
            >
              +
            </button>

            {/* Message Input */}
            <textarea
              placeholder="Ask Aether anything..."
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault()
                  handleSendMessage()
                }
              }}
              rows={Math.min(5, Math.max(1, message.split('\n').length, Math.ceil(message.length / 65)))}
              className="flex-1 min-w-0 min-h-[40px] max-h-40 resize-none overflow-y-auto outline-none text-sm text-[#302B38] placeholder:text-[#AAA1AF] bg-transparent py-3"
            />

            {/* Send Button */}
            <button
              type="button"
              onClick={handleSendMessage}
              className="w-9 h-9 shrink-0 flex items-center justify-center bg-[#9B7BD3] hover:bg-[#8968C4] text-white rounded-xl transition text-lg"
              aria-label="Send message"
            >
              ↑
            </button>

          </div>

          <p className="text-center text-[11px] text-[#AAA1AF] mt-2">
            Aether can make mistakes. Verify important information.
          </p>

        </div>

      </main>

    </div >
  )
}

export default App
