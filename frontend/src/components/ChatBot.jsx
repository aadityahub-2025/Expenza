import { useState, useRef, useEffect } from "react";
import { LuBot, LuSend, LuX } from "react-icons/lu";
import { motion as Motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useAuth } from "../context/AuthContext";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const { token } = useAuth();
  const reduceMotion = useReducedMotion();

  const [messages, setMessages] = useState([
    {
      sender: "AI",
      text: "Hello! I'm your Expenza Finance Assistant. Ask me about your spending, budgets, savings, or predictions.",
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!message.trim() || !token) return;

    const userMessage = {
      sender: "You",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ message: userMessage.text }),
      });

      if (response.ok) {
        const data = await response.json();
        setMessages((prev) => [...prev, { sender: "AI", text: data.response }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { sender: "AI", text: "Sorry, I had trouble processing that. Please try again." },
        ]);
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          sender: "AI",
          text: "Connection error. Please check your backend URL in the app configuration.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Motion.button
        type="button"
        aria-label="Toggle AI assistant"
        whileHover={reduceMotion ? undefined : { scale: 1.04 }}
        whileTap={reduceMotion ? undefined : { scale: 0.96 }}
        onClick={() => setOpen((prev) => !prev)}
        className="fixed bottom-20 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/30 bg-[#059669] text-white shadow-lg transition hover:bg-[#047857] dark:bg-[#10B981] dark:text-[#042117] dark:hover:bg-[#34D399] sm:bottom-6 sm:right-6 sm:h-13 sm:w-13"
      >
        <LuBot className="text-xl" />
      </Motion.button>

      <AnimatePresence>
        {open && (
          <Motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
            className="bento-card fixed bottom-36 right-4 z-50 w-[calc(100vw-2rem)] overflow-hidden sm:bottom-22 sm:right-6 sm:w-96"
          >
            <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3.5 dark:border-white/[0.08] dark:bg-[#111827]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 text-[#059669] dark:text-[#34D399]">
                  <LuBot className="text-base" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#0F172A] dark:text-[#F9FAFB]">
                    Expenza AI Assistant
                  </h2>
                  <p className="text-[11px] text-[#64748B] dark:text-[#9CA3AF]">
                    Context-aware finance helper
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close AI assistant"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-[#64748B] transition hover:bg-slate-200/70 dark:text-[#9CA3AF] dark:hover:bg-white/[0.06]"
              >
                <LuX className="text-base" />
              </button>
            </div>

            <div className="h-80 space-y-3 overflow-y-auto p-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`rounded-2xl p-3 text-sm ${
                    msg.sender === "AI"
                      ? "border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#F9FAFB]"
                      : "ml-6 bg-[#059669] text-white dark:bg-[#10B981] dark:text-[#042117]"
                  }`}
                >
                  <p className="text-[11px] font-semibold opacity-75">{msg.sender}</p>
                  <p className="mt-1 whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                </div>
              ))}
              {loading && (
                <div
                  className="flex items-center gap-1.5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 dark:border-white/[0.08] dark:bg-white/[0.04]"
                  aria-label="AI is typing"
                >
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981] [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981] [animation-delay:300ms]" />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="flex border-t border-[#E2E8F0] bg-[#F8FAFC] dark:border-white/[0.08] dark:bg-[#111827]">
              <input
                type="text"
                placeholder="Ask about expenses, budget, savings..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={loading}
                className="flex-1 bg-transparent px-4 py-3 text-sm text-[#0F172A] outline-none placeholder:text-[#64748B] disabled:opacity-50 dark:text-[#F9FAFB] dark:placeholder:text-[#9CA3AF]"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !loading) sendMessage();
                }}
              />

              <button
                type="button"
                aria-label="Send message"
                onClick={sendMessage}
                disabled={loading || !message.trim()}
                className="px-4 text-[#059669] transition hover:bg-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-40 dark:text-[#34D399]"
              >
                <LuSend className="text-base" />
              </button>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
