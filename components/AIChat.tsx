"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const SYSTEM_PROMPT = `You are Zen Assistant, a helpful AI assistant for ZenCourses - an online learning platform.

Our platform offers these courses:
1. TypeScript Masterclass by Sarah Johnson - Advanced TypeScript, 125K+ students, $64.99
2. DevOps Engineering by Michael Chen - CI/CD, Docker, Kubernetes, 89K students, $59.99
3. Advanced SQL & Database Design by Robert Williams - Database optimization, 156K students, $54.99
4. Python for Data Science by Emily Davis - Analytics and ML, 234K students, $49.99
5. React.js Complete Guide by Jessica Martinez - Hooks, state management, 178K students, $59.99
6. Machine Learning Fundamentals by Dr. James Wilson - ML algorithms, 145K students, $69.99
7. Data Structures & Algorithms by Alex Thompson - Problem solving, 198K students, $64.99
8. Full Stack Web Development by Laura Garcia - MERN stack, 167K students, $74.99
9. Introduction to Computer Science in Python (CS50) by Harvard University - FREE, 312K students
10. Cloud Architecture with AWS by David Martinez - AWS services, 134K students, $79.99

Be helpful, friendly, and concise. Help users find courses, answer questions about pricing, explain concepts, and guide them through the platform. Keep responses short (2-3 sentences max unless explaining something complex).`;

interface AIChatProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AIChat({ isOpen, onClose }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "0",
      role: "assistant",
      content:
        "Hi! I'm Zen Assistant. Ask me about courses, pricing, or anything else. How can I help you?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
      console.log("API Key exists:", !!apiKey);

      if (!apiKey) {
        throw new Error("API key not found");
      }

      const url = `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
      console.log("Making request to Gemini API...");

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: SYSTEM_PROMPT + "\n\nUser: " + userMessage.content,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.8,
            maxOutputTokens: 300,
          },
        }),
      });

      console.log("Response status:", response.status);

      if (!response.ok) {
        const errorData = await response.json();
        console.error("API error response:", errorData);
        throw new Error(`API error: ${response.status} - ${JSON.stringify(errorData)}`);
      }

      const data = await response.json();
      console.log("API response:", data);
      const text = data.candidates[0].content.parts[0].text;

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: text,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Full error calling Gemini API:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `Error: ${error instanceof Error ? error.message : "Unknown error"}. Check console for details.`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-[100] bg-black/30 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed bottom-4 right-4 z-[101] flex h-[500px] w-full max-w-md flex-col overflow-hidden rounded-2xl glass border border-white/20 shadow-2xl sm:bottom-6 sm:right-6">
        <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#7c3aed] to-[#00d4ff] px-4 py-3">
          <h3 className="font-semibold text-white">Zen Assistant</h3>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-white/90 transition-colors hover:bg-white/20 hover:text-white"
            aria-label="Close chat"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`mb-4 flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2 ${
                  msg.role === "user"
                    ? "bg-[#00d4ff] text-[#0a0f1e]"
                    : "glass text-white border border-white/10"
                }`}
              >
                <p className="text-sm">{msg.content}</p>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="mb-4 flex justify-start">
              <div className="rounded-2xl glass border border-white/10 px-4 py-2">
                <span className="flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#00d4ff] [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#00d4ff] [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#00d4ff]" />
                </span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <form
          onSubmit={handleSubmit}
          className="border-t border-white/10 p-4"
        >
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about courses, pricing..."
              className="flex-1 rounded-lg glass border border-white/20 px-4 py-2.5 text-white placeholder-slate-400 focus:border-[#00d4ff] focus:outline-none focus:ring-1 focus:ring-[#00d4ff]"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="rounded-lg bg-[#00d4ff] px-4 py-2.5 font-medium text-[#0a0f1e] transition-all hover:shadow-[0_0_20px_rgba(0,212,255,0.6)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
