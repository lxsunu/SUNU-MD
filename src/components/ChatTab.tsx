import React, { useRef, useEffect } from "react";
import { Terminal, Send, Cpu, Trash2, Zap, Shield, Smartphone, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { Message } from "../types";

interface ChatTabProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  onClearHistory: () => void;
  isLoading: boolean;
  hasApiKey: boolean;
}

export const ChatTab: React.FC<ChatTabProps> = ({
  messages,
  onSendMessage,
  onClearHistory,
  isLoading,
  hasApiKey,
}) => {
  const [inputText, setInputText] = React.useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText);
    setInputText("");
  };

  const handleQuickCommand = (cmd: string) => {
    if (isLoading) return;
    onSendMessage(cmd);
  };

  const formatMessageText = (text: string) => {
    // Basic Markdown support for WhatsApp styles (bold *, code `)
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      let formatted = line;
      // Bold: *text*
      formatted = formatted.replace(/\*(.*?)\*/g, '<strong class="text-emerald-400 font-semibold">$1</strong>');
      // Inline code: `text`
      formatted = formatted.replace(/`(.*?)`/g, '<code class="px-1 py-0.5 bg-slate-950 border border-slate-800 rounded font-mono text-blue-300 text-xs">$1</code>');
      
      return (
        <p key={idx} className="min-h-[1.2rem]" dangerouslySetInnerHTML={{ __html: formatted }} />
      );
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-220px)] min-h-[500px]">
      {/* Quick Commands Drawer */}
      <div className="lg:col-span-3 bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl shadow-lg flex flex-col justify-between space-y-4">
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2.5">
            <Cpu className="w-4 h-4 text-emerald-400" />
            <h3 className="text-white font-bold text-sm">Bot Commands Menu</h3>
          </div>
          <p className="text-slate-400 text-xs">
            Click any command shortcut below to simulate running it inside the SUNU-MD WhatsApp container:
          </p>
          
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
            {[
              { label: ".menu", desc: "Full Help List", cmd: ".menu" },
              { label: ".ping", desc: "Check Bot Latency", cmd: ".ping" },
              { label: ".alive", desc: "Bot Status Ping", cmd: ".alive" },
              { label: ".owner", desc: "Developer Information", cmd: ".owner" },
              { label: ".status", desc: "Server resource monitor", cmd: ".status" },
            ].map((item, idx) => (
              <button
                key={idx}
                id={`btn-shortcut-${item.cmd.replace(".", "")}`}
                onClick={() => handleQuickCommand(item.cmd)}
                className="p-2.5 bg-slate-950/60 hover:bg-slate-950 border border-slate-800 hover:border-emerald-500/50 rounded-xl text-left transition-all group flex flex-col justify-center cursor-pointer"
              >
                <span className="text-xs font-bold text-emerald-400 group-hover:text-emerald-300 font-mono">
                  {item.label}
                </span>
                <span className="text-[10px] text-slate-500 truncate mt-0.5">
                  {item.desc}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="p-3 bg-slate-950/40 border border-slate-800/60 rounded-xl text-[10px] text-slate-400 leading-relaxed">
          <strong>⚡ Active SDK:</strong> Using `@google/genai` to deliver real-time AI capabilities over secure proxy gateways.
        </div>
      </div>

      {/* Main Sandbox Interactive Window */}
      <div className="lg:col-span-9 bg-slate-900/60 border border-slate-800/80 rounded-2xl shadow-lg flex flex-col overflow-hidden h-full">
        {/* Status Header */}
        <div className="p-4 bg-slate-950/40 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 absolute -right-0.5 -bottom-0.5 border border-slate-900" />
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center font-bold text-slate-950 text-sm">
                SM
              </div>
            </div>
            <div>
              <h3 className="text-white font-bold text-sm">SUNU-MD AI Sandbox</h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[10px] text-slate-400 flex items-center gap-1">
                  <Shield className="w-3 h-3 text-emerald-400" />
                  {hasApiKey ? "Advanced AI Engine" : "Offline Simulator Mode"}
                </span>
              </div>
            </div>
          </div>

          <button
            id="btn-clear-chat"
            onClick={onClearHistory}
            title="Clear Chat Logs"
            className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-red-500/30 text-slate-400 hover:text-red-400 rounded-xl transition-all cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Info Banner if missing Gemini API Key */}
        {!hasApiKey && (
          <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2.5 flex items-center justify-between text-[11px] text-amber-300">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              Simulated Offline Mode: Provide your **GEMINI_API_KEY** in the secrets settings to unlock full cognitive bot replies!
            </span>
          </div>
        )}

        {/* Chat Message Lists */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, index) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={index}
                className={`flex ${isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] md:max-w-[75%] p-3.5 rounded-2xl shadow-md space-y-1 ${
                    isUser
                      ? "bg-gradient-to-r from-emerald-600 to-teal-700 border border-emerald-500/10 text-white rounded-tr-none"
                      : "bg-slate-950/80 border border-slate-800/80 text-slate-100 rounded-tl-none"
                  }`}
                >
                  <div className="text-xs md:text-sm leading-relaxed space-y-1">
                    {formatMessageText(msg.text)}
                  </div>
                  
                  <div className="flex items-center justify-between gap-4 pt-1.5 text-[10px] text-slate-400 font-mono">
                    <span>
                      {msg.isSimulated && (
                        <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-850 text-[9px] text-slate-400 uppercase tracking-wide mr-2.5">
                          Simulated
                        </span>
                      )}
                    </span>
                    <span>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-950/80 border border-slate-800/80 p-4 rounded-2xl rounded-tl-none flex items-center gap-3">
                <Loader2 className="w-4 h-4 text-emerald-400 animate-spin" />
                <span className="text-xs text-slate-400 font-medium">SUNU-MD is thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar Form */}
        <form onSubmit={handleSubmit} className="p-4 bg-slate-950/50 border-t border-slate-800 flex gap-2">
          <input
            id="chat-input"
            type="text"
            placeholder="Type a message or WhatsApp command (e.g., .menu, .alive)..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isLoading}
            className="flex-1 px-4 py-3 bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl text-white placeholder-slate-500 text-xs md:text-sm outline-none transition-all"
          />
          <button
            id="btn-send-message"
            type="submit"
            disabled={isLoading || !inputText.trim()}
            className="px-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center disabled:opacity-40 shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
