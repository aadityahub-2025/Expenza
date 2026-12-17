import { useState, useRef, useEffect } from "react";
import { FaPaperPlane, FaTimes } from "react-icons/fa";
import { motion as Motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import Illustration from "./Illustration";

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
      text: "👋 Hello! I'm your AI Expense Assistant. Ask me about your spending, budgets, savings, or predictions!",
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
          { sender: "AI", text: "Sorry, I had trouble processing that. Please try again!" },
        ]);
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          sender: "AI",
          text: "⚠️ Connection error. Please check your backend URL in the app configuration.",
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
        whileHover={reduceMotion ? undefined : { scale: 1.08 }}
        whileTap={reduceMotion ? undefined : { scale: 0.94 }}
        onClick={() => setOpen((prev) => !prev)}
        className="fixed bottom-24 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-violet-300/50 bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-600 p-0.5 text-white shadow-[0_12px_32px_rgba(139,92,246,0.5)] sm:bottom-8 sm:right-8 sm:h-15 sm:w-15"
      >
        <Illustration
          name="chatbot-avatar"
          alt="Expenza AI assistant"
          loading="eager"
          className="h-full w-full rounded-full"
        />
      </Motion.button>

      <AnimatePresence>
        {open && (
          <Motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 36, scale: 0.96 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            className="glass-panel fixed bottom-40 right-4 z-50 w-[calc(100vw-2rem)] overflow-hidden rounded-3xl sm:bottom-28 sm:right-8 sm:w-96"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 p-4 text-white">
              <div className="flex items-center gap-3">
                <Illustration
                  name="chatbot-avatar"
                  alt=""
                  loading="eager"
                  className="h-9 w-9 rounded-full ring-2 ring-white/30"
                />
                <div>
                  <h2 className="text-sm font-bold">Expenza AI Assistant</h2>
                  <p className="text-[11px] text-indigo-100">Powered by your live data</p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close AI assistant"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/15 hover:text-white"
              >
                <FaTimes />
              </button>
            </div>

            <div className="h-80 space-y-3 overflow-y-auto p-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`rounded-2xl p-3 text-sm ${
                    msg.sender === "AI"
                      ? "border border-slate-200/70 bg-slate-100/80 text-slate-700 dark:border-white/10 dark:bg-white/[0.07] dark:text-slate-100"
                      : "ml-6 bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-md"
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold opacity-80">
                    {msg.sender === "AI" && (
                      <Illustration
                        name="chatbot-avatar"
                        alt=""
                        loading="lazy"
                        className="h-5 w-5 rounded-full"
                      />
                    )}
                    <span>{msg.sender}</span>
                  </div>
                  <p className="mt-1 whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                </div>
              ))}
              {loading && (
                <div
                  className="flex items-center gap-2 rounded-2xl border border-slate-200/70 bg-slate-100/80 p-3 dark:border-white/10 dark:bg-white/[0.07]"
                  aria-label="AI is typing"
                >
                  <span className="h-2 w-2 animate-bounce rounded-full bg-violet-400" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-violet-400 [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-violet-400 [animation-delay:300ms]" />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="flex border-t border-slate-200/70 bg-white/60 dark:border-white/10 dark:bg-white/[0.03]">
              <input
                type="text"
                placeholder="Ask about expenses, budget, savings..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={loading}
                className="flex-1 bg-transparent px-4 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 disabled:opacity-50 dark:text-white"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !loading) sendMessage();
                }}
              />

              <button
                type="button"
                aria-label="Send message"
                onClick={sendMessage}
                disabled={loading || !message.trim()}
                className="bg-gradient-to-r from-indigo-500 to-violet-600 px-5 text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FaPaperPlane className={loading ? "animate-pulse" : ""} />
              </button>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
