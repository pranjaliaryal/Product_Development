"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { getSolutions, type Solution } from "@/lib/api";

interface Message {
  from: "user" | "bot";
  text: string;
}

const STATIC_FAQ: Record<string, string> = {
  hello: "Hi there! How can I help you today?",
  hi: "Hello! Welcome to PraSouls. How can I assist you?",
  contact:
    "You can reach us through our Contact page. Fill out the form and we'll get back to you shortly!",
  pricing:
    "Our pricing depends on the project scope. Please contact us through the Contact page for a custom quote.",
  price:
    "Our pricing depends on the project scope. Please contact us through the Contact page for a custom quote.",
  cost:
    "Our pricing depends on the project scope. Please contact us through the Contact page for a custom quote.",
  location: "We are based in Kathmandu, Nepal.",
  where: "Our office is located in Kathmandu, Nepal.",
  hours: "We are available Monday to Friday, 9 AM to 6 PM (Nepal Time).",
  time: "We are available Monday to Friday, 9 AM to 6 PM (Nepal Time).",
  about:
    "PraSouls (Pranjali's Solutions) is a startup providing AI-powered software solutions to businesses across various industries.",
  who: "PraSouls (Pranjali's Solutions) is an AI-powered software solutions startup based in Kathmandu, Nepal.",
  thank: "You're welcome! Feel free to ask if you have any other questions.",
  thanks: "You're welcome! Let me know if there's anything else I can help with.",
  bye: "Goodbye! Feel free to reach out anytime. Have a great day!",
};

const FALLBACK = "I'm not sure about that. Try asking about our solutions, services, location, pricing, or contact info!";

const MIN_W = 300;
const MIN_H = 280;
const MAX_W = 600;
const MAX_H = 600;

function buildSolutionsList(solutions: Solution[]): string {
  const list = solutions.map((s) => `${s.icon} ${s.title}`).join("\n");
  return `Here's what we offer:\n\n${list}\n\nAsk about any specific solution for more details, or visit our Solutions page!`;
}

function findMatchingSolution(input: string, solutions: Solution[]): Solution | null {
  const lower = input.toLowerCase();
  for (const s of solutions) {
    const titleWords = s.title.toLowerCase().split(/\s+/);
    // Match if any significant word from the title appears in input
    for (const word of titleWords) {
      if (word.length > 2 && lower.includes(word)) return s;
    }
  }
  return null;
}

function getBotReply(input: string, solutions: Solution[]): string {
  const lower = input.toLowerCase();

  // Check for solutions/services list request
  if (
    lower.includes("solution") ||
    lower.includes("service") ||
    lower.includes("offer") ||
    lower.includes("provide") ||
    lower.includes("what do you do")
  ) {
    // Check if asking about a specific solution
    const match = findMatchingSolution(input, solutions);
    if (match) {
      return `${match.icon} ${match.title}\n\n${match.details || match.description}`;
    }
    // Otherwise list all solutions
    if (solutions.length > 0) {
      return buildSolutionsList(solutions);
    }
  }

  // Check for specific solution by name
  const match = findMatchingSolution(input, solutions);
  if (match) {
    return `${match.icon} ${match.title}\n\n${match.details || match.description}`;
  }

  // Static FAQ
  for (const [keyword, response] of Object.entries(STATIC_FAQ)) {
    if (lower.includes(keyword)) return response;
  }

  return FALLBACK;
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { from: "bot", text: "Hi! I'm PraSouls Assistant. Ask me about our solutions, services, location, or anything else!" },
  ]);
  const [input, setInput] = useState("");
  const [size, setSize] = useState({ w: 320, h: 400 });
  const [solutions, setSolutions] = useState<Solution[]>([]);
  const endRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startX: number; startY: number; startW: number; startH: number } | null>(null);

  // Fetch solutions once on mount
  useEffect(() => {
    getSolutions().then(setSolutions).catch(() => {});
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!dragRef.current) return;
    const { startX, startY, startW, startH } = dragRef.current;
    const newW = Math.min(MAX_W, Math.max(MIN_W, startW - (e.clientX - startX)));
    const newH = Math.min(MAX_H, Math.max(MIN_H, startH - (e.clientY - startY)));
    setSize({ w: newW, h: newH });
  }, []);

  const onMouseUp = useCallback(() => {
    dragRef.current = null;
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);
    document.body.style.userSelect = "";
    document.body.style.cursor = "";
  }, [onMouseMove]);

  function startResize(e: React.MouseEvent) {
    e.preventDefault();
    dragRef.current = { startX: e.clientX, startY: e.clientY, startW: size.w, startH: size.h };
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
    document.body.style.userSelect = "none";
    document.body.style.cursor = "nw-resize";
  }

  function send() {
    const text = input.trim();
    if (!text) return;
    const userMsg: Message = { from: "user", text };
    const botMsg: Message = { from: "bot", text: getBotReply(text, solutions) };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 bg-primary hover:bg-primary-dark text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition"
        aria-label="Toggle chat"
      >
        {open ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </button>

      {/* Chat panel */}
      {open && (
        <div
          className="fixed bottom-24 right-6 z-50 bg-white rounded-xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
          style={{ width: size.w, height: size.h }}
        >
          {/* Resize handle (top-left corner) */}
          <div
            onMouseDown={startResize}
            className="absolute top-0 left-0 w-4 h-4 cursor-nw-resize z-10"
            title="Drag to resize"
          >
            <svg className="w-3 h-3 m-0.5 text-gray-400" viewBox="0 0 6 6" fill="currentColor">
              <circle cx="1" cy="1" r="1" />
              <circle cx="4" cy="1" r="1" />
              <circle cx="1" cy="4" r="1" />
            </svg>
          </div>

          {/* Header */}
          <div className="bg-primary text-white px-4 py-3 font-semibold text-sm flex items-center justify-between shrink-0">
            <span>PraSouls Assistant</span>
            <span className="text-white/50 text-xs">Drag top-left to resize</span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-3 py-2 rounded-lg text-sm whitespace-pre-line ${
                    msg.from === "user"
                      ? "bg-primary text-white"
                      : "bg-gray-100 text-secondary"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <div className="border-t p-2 flex gap-2 shrink-0">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type a message..."
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              onClick={send}
              className="bg-primary text-white px-3 py-2 rounded-lg text-sm hover:bg-primary-dark transition"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
