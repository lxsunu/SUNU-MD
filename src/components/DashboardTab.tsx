import React from "react";
import { Terminal, Shield, Zap, Cpu, Users, Smartphone, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

interface DashboardTabProps {
  stats: {
    uptime: string;
    ping: string;
    ram: string;
    cpu: string;
    messagesProcessed: number;
    commandsCount: number;
    linkedDevice: string | null;
  };
  hasApiKey: boolean;
  onNavigate: (tab: "pairing" | "chat" | "config" | "commands" | "logs") => void;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({ stats, hasApiKey, onNavigate }) => {
  return (
    <div className="space-y-6">
      {/* Banner / Hero Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 md:p-8 shadow-xl"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          <div className="text-center md:text-left space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              v3.0.0-PRO Active
            </span>
            <h1 id="dashboard-title" className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              SUNU-MD <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-400">Mini BOT</span> Control Panel
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl">
              Unleash ultimate automation and conversational intelligence in your WhatsApp. Link your device, fine-tune the config, test commands in the sandbox, and host seamlessly on GitHub.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 justify-center md:justify-start">
              <button
                id="btn-link-device"
                onClick={() => onNavigate("pairing")}
                className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-semibold rounded-xl shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 transition-all text-sm flex items-center gap-2 cursor-pointer"
              >
                <Smartphone className="w-4 h-4" />
                Link WhatsApp Device
              </button>
              <button
                id="btn-go-sandbox"
                onClick={() => onNavigate("chat")}
                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl border border-slate-700/80 transition-all text-sm flex items-center gap-2 cursor-pointer"
              >
                <Terminal className="w-4 h-4 text-emerald-400" />
                Open AI Sandbox
              </button>
            </div>
          </div>
          
          <div className="bg-slate-950/80 border border-slate-800 p-5 rounded-2xl w-full md:w-80 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Engine Status</span>
              <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                ONLINE
              </span>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-blue-400" /> API Gateway</span>
                <span className={hasApiKey ? "text-emerald-400 font-medium" : "text-amber-400 font-medium"}>
                  {hasApiKey ? "Connected (Gemini)" : "Simulator Backup Active"}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-purple-400" /> Linked WhatsApp</span>
                <span className="text-slate-200 font-semibold">
                  {stats.linkedDevice ? stats.linkedDevice : "None (Disconnected)"}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-yellow-400" /> Response Delay</span>
                <span className="text-emerald-400 font-mono font-medium">{stats.ping}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Grid of System Resource Indicators */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Uptime", value: stats.uptime, icon: Terminal, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
          { label: "RAM Usage", value: stats.ram, icon: Cpu, color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
          { label: "CPU Load", value: stats.cpu, icon: Zap, color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
          { label: "Active Threads", value: "8 / 8 Optimized", icon: Shield, color: "text-purple-400 bg-purple-500/10 border-purple-500/20" }
        ].map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="bg-slate-900/40 border border-slate-800/80 p-5 rounded-xl flex items-center gap-4 shadow-md"
          >
            <div className={`p-3 rounded-lg border ${item.color.split(" ")[1]} ${item.color.split(" ")[2]}`}>
              <item.icon className={`w-5 h-5 ${item.color.split(" ")[0]}`} />
            </div>
            <div>
              <p className="text-slate-400 text-xs font-medium tracking-wide">{item.label}</p>
              <p className="text-white text-base font-bold mt-0.5">{item.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Statistics & Quick Configuration Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Statistics Board */}
        <div className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl shadow-lg space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-white font-bold text-lg flex items-center gap-2">
              <span className="w-1.5 h-6 bg-emerald-500 rounded" />
              Bot Operational Stats
            </h3>
            <span className="text-xs text-slate-400">Live Telemetry</span>
          </div>
          
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-slate-950/40 border border-slate-800/60 rounded-xl">
              <span className="text-xs text-slate-400 block mb-1">Messages</span>
              <span className="text-white font-mono font-bold text-2xl">{stats.messagesProcessed}</span>
            </div>
            <div className="p-4 bg-slate-950/40 border border-slate-800/60 rounded-xl">
              <span className="text-xs text-slate-400 block mb-1">Commands</span>
              <span className="text-white font-mono font-bold text-2xl">{stats.commandsCount}</span>
            </div>
            <div className="p-4 bg-slate-950/40 border border-slate-800/60 rounded-xl">
              <span className="text-xs text-slate-400 block mb-1">Link Rate</span>
              <span className="text-emerald-400 font-mono font-bold text-2xl">99.8%</span>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-white text-xs font-semibold tracking-wider text-slate-400 uppercase">Recent Core Activity</h4>
            <div className="space-y-2.5 text-xs font-mono text-slate-300">
              <div className="flex justify-between p-2 bg-slate-950/30 rounded border border-slate-800/40">
                <span className="text-slate-400">03:17:15 [SYSTEM]</span>
                <span className="text-emerald-400 font-medium">Boot sequence completed</span>
              </div>
              <div className="flex justify-between p-2 bg-slate-950/30 rounded border border-slate-800/40">
                <span className="text-slate-400">03:17:18 [API]</span>
                <span className="text-blue-400 font-medium">Listening on port 3000</span>
              </div>
              <div className="flex justify-between p-2 bg-slate-950/30 rounded border border-slate-800/40">
                <span className="text-slate-400">03:17:21 [MD]</span>
                <span className="text-purple-400 font-medium">Baileys WA engine initialized</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Launch & GitHub Setup Card */}
        <div className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl shadow-lg flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <h3 className="text-white font-bold text-lg flex items-center gap-2">
              <span className="w-1.5 h-6 bg-blue-500 rounded" />
              Prepare for GitHub Push
            </h3>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
              To host SUNU-MD on your personal GitHub account, go to the <strong className="text-blue-400">Deployment Hub</strong> tab. There you can custom-generate your operational configurations, export the necessary configuration blocks, and follow step-by-step instructions to get your WhatsApp bot live 24/7 on hosting giants like Heroku, Koyeb, and Render!
            </p>
          </div>

          <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-400">
              <HelpCircle className="w-4 h-4 text-emerald-400" />
              <span>Quick Deployment Checklist:</span>
            </div>
            <ul className="text-xs text-slate-400 space-y-1.5 pl-5 list-decimal">
              <li>Generate WhatsApp Pairing Code for authentication.</li>
              <li>Toggle features inside the 'Config Customizer'.</li>
              <li>Export and copy your custom environment variables.</li>
              <li>Push configuration files directly to your GitHub repository!</li>
            </ul>
          </div>

          <div className="flex justify-end pt-1">
            <button
              id="btn-nav-config"
              onClick={() => onNavigate("config")}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-xs tracking-wider transition-all cursor-pointer flex items-center gap-2"
            >
              Get Started with GitHub Deployment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
