import React, { useState } from "react";
import { Terminal, Search, Flame, Code, Users, Cpu, FileDown, BookOpen } from "lucide-react";
import { motion } from "motion/react";
import { BotCommand } from "../types";

export const CommandsTab: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const commandsList: BotCommand[] = [
    { trigger: ".ping", category: "general", description: "Test response speed and server latency.", usage: ".ping" },
    { trigger: ".alive", category: "general", description: "Display bot active status, runtime, developer and host specifications.", usage: ".alive" },
    { trigger: ".owner", category: "general", description: "Display contact and social credentials for Sununath.", usage: ".owner" },
    { trigger: ".status", category: "general", description: "System CPU load, current RAM allocations, and uptime specifications.", usage: ".status" },
    
    { trigger: ".kick", category: "group", description: "Remove a specific user from the WhatsApp group chat (Admin Only).", usage: ".kick @user" },
    { trigger: ".add", category: "group", description: "Add a member to the WhatsApp group via mobile number.", usage: ".add 917012345678" },
    { trigger: ".promote", category: "group", description: "Promote a member to WhatsApp group administrator status (Admin Only).", usage: ".promote @user" },
    { trigger: ".demote", category: "group", description: "Demote a group administrator back to normal participant.", usage: ".demote @user" },
    { trigger: ".tagall", category: "group", description: "Mention/tag every single participant inside the group chat (Admin Only).", usage: ".tagall [announcement text]" },
    
    { trigger: ".ai", category: "ai", description: "Chat and answer questions with Gemini Conversational Intelligence integration.", usage: ".ai write a recipe for delicious pancakes" },
    { trigger: ".draw", category: "ai", description: "Generate magnificent custom AI illustrations straight inside WhatsApp.", usage: ".draw cosmic cat in cyberspace" },
    { trigger: ".translate", category: "ai", description: "Translate texts into selected target languages instantly.", usage: ".translate es Good morning" },
    
    { trigger: ".ytmp4", category: "downloader", description: "Download high-quality YouTube video and send as direct stream.", usage: ".ytmp4 https://youtube.com/watch?v=..." },
    { trigger: ".ytmp3", category: "downloader", description: "Download crystal-clear high-fidelity MP3 sound from YouTube.", usage: ".ytmp3 https://youtube.com/watch?v=..." },
    { trigger: ".ig", category: "downloader", description: "Extract and download Instagram posts, pictures or reels with URL.", usage: ".ig https://instagram.com/p/..." },
    { trigger: ".tiktok", category: "downloader", description: "Download TikTok videos without watermark instantly.", usage: ".tiktok https://tiktok.com/..." },

    { trigger: ".sticker", category: "utility", description: "Convert an attached image or short video into a custom WhatsApp sticker.", usage: ".sticker [reply to image]" },
    { trigger: ".attp", category: "utility", description: "Create animated color-flowing text sticker.", usage: ".attp Sunu-MD" },
    { trigger: ".shortlink", category: "utility", description: "Shorten a long web link into tiny cleaner URL.", usage: ".shortlink https://example-long-path.com" },
  ];

  const categories = [
    { id: "all", label: "All Commands", icon: BookOpen },
    { id: "general", label: "General Specs", icon: Cpu },
    { id: "group", label: "Group Admin", icon: Users },
    { id: "ai", label: "AI & Models", icon: Flame },
    { id: "downloader", label: "Downloader", icon: FileDown },
    { id: "utility", label: "Utility & Sticker", icon: Code }
  ];

  const filteredCommands = commandsList.filter((cmd) => {
    const matchesSearch = cmd.trigger.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          cmd.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "all" || cmd.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Search and Filters Header */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl shadow-md">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input
            id="search-commands"
            type="text"
            placeholder="Search commands (e.g. .ping, AI, kick)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl text-white text-xs outline-none transition-all placeholder-slate-500"
          />
        </div>

        <div className="flex flex-wrap gap-2 justify-center md:justify-end w-full md:w-auto">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-filter-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  isActive
                    ? "bg-emerald-500/10 border-emerald-500/35 text-emerald-400"
                    : "bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Commands Grid list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCommands.length > 0 ? (
          filteredCommands.map((cmd, idx) => (
            <motion.div
              key={cmd.trigger}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.02 }}
              className="bg-slate-900/40 border border-slate-800/80 hover:border-slate-700/80 p-5 rounded-xl flex flex-col justify-between shadow-md group transition-all"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                    {cmd.trigger}
                  </span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider bg-slate-950 border border-slate-800 text-slate-400">
                    {cmd.category}
                  </span>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">
                  {cmd.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/60">
                <span className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Usage Sample:
                </span>
                <code className="block p-2 bg-slate-950 border border-slate-850 rounded-lg text-[11px] font-mono text-emerald-400 truncate">
                  {cmd.usage}
                </code>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-12 flex flex-col items-center justify-center text-center space-y-3">
            <Terminal className="w-10 h-10 text-slate-600 animate-pulse" />
            <div>
              <p className="text-white text-sm font-semibold">No commands found</p>
              <p className="text-slate-400 text-xs mt-0.5">Try refining your search keyword or switching categories.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
