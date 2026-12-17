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

  // Auto-scroll to latest message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Send message to backend API
  const sendMessage = async () => {
    if (!message.trim() || !token) return;

    const userMessage = {
      sender: "You",
      text: message,
    };

    // Add user message immediately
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
        const aiReply = {
          sender: "AI",
          text: data.response,
        };
        setMessages((prev) => [...prev, aiReply]);
      } else {
        const aiError = {
          sender: "AI",
          text: "Sorry, I had trouble processing that. Please try again!",
        };
        setMessages((prev) => [...prev, aiError]);
      }
    } catch (error) {
      console.error("Chat error:", error);
      const aiError = {
        sender: "AI",
        text: "⚠️ Connection error. Please check your backend URL in the app configuration.",
      };
      setMessages((prev) => [...prev, aiError]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <Motion.button
        whileHover={reduceMotion ? undefined : { scale: 1.1 }}
        whileTap={reduceMotion ? undefined : { scale: 0.9 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-4 sm:right-8 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-purple-600 text-white shadow-2xl flex items-center justify-center text-2xl z-50"
      >
        <Illustration
          name="chatbot-avatar"
          alt="Expenza AI assistant"
          loading="eager"
          className="w-full h-full rounded-full"
        />
      </Motion.button>

      <AnimatePresence>
        {open && (
          <Motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 60 }}
            className="fixed bottom-24 right-4 sm:right-28 w-[calc(100vw-2rem)] sm:w-96 bg-white dark:bg-[#151f38] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-indigo-600 p-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Illustration
                  name="chatbot-avatar"
                  alt=""
                  loading="eager"
                  className="w-10 h-10 rounded-full"
                />
                <h2 className="font-bold text-lg">AI Assistant</h2>
              </div>

              <FaTimes
                className="cursor-pointer"
                onClick={() => setOpen(false)}
              />
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-xl ${
                    msg.sender === "AI"
                      ? "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-100"
                      : "bg-indigo-600 text-white"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {msg.sender === "AI" && (
                      <Illustration
                        name="chatbot-avatar"
                        alt=""
                        loading="lazy"
                        className="w-7 h-7 rounded-full"
                      />
                    )}
                    <strong>{msg.sender}</strong>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>
              ))}
              {loading && (
                <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center gap-2" aria-label="AI is typing">
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:150ms]" />
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:300ms]" />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="flex border-t border-slate-200 dark:border-slate-700">
              <input
                type="text"
                placeholder="Ask about expenses, budget, savings..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={loading}
                className="flex-1 bg-transparent p-4 outline-none text-slate-800 dark:text-white placeholder-slate-500 disabled:opacity-50"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !loading) sendMessage();
                }}
              />

              <button
                onClick={sendMessage}
                disabled={loading || !message.trim()}
                className="px-5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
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