import { useState, useRef, useEffect } from "react";
import api from "../api";

export default function ChatBox() {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Namaste! I am your Smart Bharat AI Civic Assistant. How can I help you today with government schemes, municipal complaints, or general portal navigation?",
      time: "Just now"
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const suggestions = [
    "How to apply for PM Kisan scheme?",
    "Process to report a broken street light?",
    "Where can I track my garbage complaint status?",
    "What documents are needed for Ayushman Bharat?"
  ];

  // Auto-scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    // Add user message
    const newMsg = {
      sender: "user",
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages((prev) => [...prev, newMsg]);
    if (!textToSend) setInput("");
    setIsTyping(true);

    try {
      const response = await api.post("/chat", { question: text });
      let aiText = "Sorry, I am unable to process your request at this time.";
      if (response.data.success) {
        aiText = response.data.data.answer;
      }
      
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: aiText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Sorry, there was an error connecting to the AI server.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] min-h-[500px] border border-slate-200 bg-white rounded-2xl shadow-xs overflow-hidden">
      {/* Chat header */}
      <div className="flex items-center gap-3 bg-slate-900 px-6 py-4 text-white">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 font-bold">
          🤖
        </div>
        <div>
          <h3 className="font-bold text-sm">Smart Assistant</h3>
          <p className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            AI Agent Online
          </p>
        </div>
      </div>

      {/* Suggestion Chips */}
      {messages.length === 1 && !isTyping && (
        <div className="p-4 bg-slate-50 border-b border-slate-100">
          <p className="text-xs font-semibold text-slate-500 mb-2.5 text-left">Suggested Questions:</p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(s)}
                className="text-xs text-left bg-white hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 text-slate-700 font-medium px-3 py-2 rounded-xl border border-slate-200 cursor-pointer transition-all"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Message history */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30">
        {messages.map((msg, idx) => {
          const isAI = msg.sender === "ai";
          return (
            <div
              key={idx}
              className={`flex w-full ${isAI ? "justify-start" : "justify-end"}`}
            >
              <div className={`flex gap-3 max-w-[80%] ${isAI ? "flex-row" : "flex-row-reverse"}`}>
                {isAI && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-sm">
                    🤖
                  </div>
                )}
                <div>
                  <div
                    className={`rounded-2xl px-4 py-3 text-sm shadow-xs text-left leading-relaxed ${
                      isAI
                        ? "bg-white text-slate-800 border border-slate-100 rounded-tl-xs"
                        : "bg-indigo-600 text-white rounded-tr-xs"
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 block px-1 text-left">
                    {msg.time}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex w-full justify-start">
            <div className="flex gap-3 max-w-[80%]">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-sm">
                🤖
              </div>
              <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-xs px-4 py-3 shadow-xs">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input bar */}
      <div className="p-4 border-t border-slate-150 bg-white flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Ask AI Civic Assistant..."
          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm"
          disabled={isTyping}
        />
        <button
          onClick={() => handleSend()}
          disabled={isTyping || !input.trim()}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-100 text-white disabled:text-slate-400 cursor-pointer disabled:cursor-not-allowed transition-all shadow-xs"
        >
          <svg className="h-5 w-5 transform rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </div>
    </div>
  );
}
