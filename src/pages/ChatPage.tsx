import { useState, useRef, useEffect } from "react";
import { Send, Sprout, Trash2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { motion, AnimatePresence } from "framer-motion";
import { getChatHistory, addChatMessage, clearChatHistory, type ChatMessage } from "@/lib/storage";
import { getAIResponse } from "@/lib/ai-responses";

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(getChatHistory);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async () => {
    const q = input.trim();
    if (!q) return;
    setInput("");
    setIsTyping(true);

    // Simulate delay
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 700));

    const response = getAIResponse(q);
    const msg = addChatMessage(q, response);
    setMessages((prev) => [...prev, msg]);
    setIsTyping(false);
    inputRef.current?.focus();
  };

  const handleClear = () => {
    clearChatHistory();
    setMessages([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-2 pl-10 md:pl-0">
          <Sprout className="h-5 w-5 text-primary" />
          <h1 className="text-lg font-semibold">Farming Assistant</h1>
        </div>
        {messages.length > 0 && (
          <button onClick={handleClear} className="text-muted-foreground hover:text-destructive transition-colors p-2">
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-4 md:px-6 py-4 space-y-4">
        {messages.length === 0 && !isTyping && (
          <div className="flex flex-col items-center justify-center h-full text-center px-4 gap-4">
            <Sprout className="h-16 w-16 text-primary/30" />
            <h2 className="text-2xl font-bold text-foreground/70" style={{ fontFamily: 'var(--font-display)' }}>
              How can I help with your farm today?
            </h2>
            <p className="text-muted-foreground max-w-md">
              Ask me about crops, fertilizers, pests, irrigation, weather, or seasons.
            </p>
            <div className="flex flex-wrap gap-2 justify-center mt-2">
              {["Best crops this season?", "How to control pests?", "Irrigation tips", "Soil health advice"].map((q) => (
                <button
                  key={q}
                  onClick={() => { setInput(q); inputRef.current?.focus(); }}
                  className="px-3 py-2 text-sm rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              {/* User */}
              <div className="flex justify-end">
                <div className="max-w-[85%] md:max-w-[70%] px-4 py-3 rounded-2xl rounded-br-md bg-chat-user text-chat-user-foreground text-sm leading-relaxed">
                  {msg.query}
                </div>
              </div>
              {/* AI */}
              <div className="flex justify-start">
                <div className="max-w-[85%] md:max-w-[70%] px-4 py-3 rounded-2xl rounded-bl-md bg-chat-ai text-chat-ai-foreground text-sm leading-relaxed prose prose-sm prose-headings:mt-2 prose-headings:mb-1 prose-p:my-1 prose-ul:my-1 prose-li:my-0">
                  <ReactMarkdown>{msg.response}</ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="px-4 py-3 rounded-2xl rounded-bl-md bg-chat-ai text-chat-ai-foreground text-sm">
              <span className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "300ms" }} />
              </span>
            </div>
          </motion.div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t border-border bg-background px-4 md:px-6 py-3">
        <div className="flex items-end gap-2 max-w-3xl mx-auto">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about crops, pests, fertilizers..."
            rows={1}
            className="flex-1 resize-none rounded-xl border border-input bg-muted/50 px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 max-h-32"
            style={{ minHeight: 44 }}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="shrink-0 h-11 w-11 flex items-center justify-center rounded-xl bg-primary text-primary-foreground disabled:opacity-40 hover:opacity-90 transition-opacity"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
