import React, { useState } from "react";
import { Settings, Copy, Check, Info, Save, FileText, Download, Code } from "lucide-react";
import { motion } from "motion/react";
import { ConfigSettings } from "../types";

interface ConfigTabProps {
  settings: ConfigSettings;
  onChangeSettings: (settings: ConfigSettings) => void;
}

export const ConfigTab: React.FC<ConfigTabProps> = ({ settings, onChangeSettings }) => {
  const [copiedEnv, setCopiedEnv] = useState(false);
  const [copiedConfig, setCopiedConfig] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleToggle = (key: keyof ConfigSettings) => {
    const updated = { ...settings, [key]: !settings[key] };
    onChangeSettings(updated);
  };

  const handleTextChange = (key: keyof ConfigSettings, val: string) => {
    const updated = { ...settings, [key]: val };
    onChangeSettings(updated);
  };

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  // Generate .env file contents
  const envContent = `# SUNU-MD WHATSAPP BOT CONFIGURATION
SESSION_ID="${settings.prefix === "." ? "SUNU_MD_SESSION_ID" : "SUNU_MD_" + settings.botName.toUpperCase().replace(/\s+/g, "_") + "_SESSION"}"
BOT_NAME="${settings.botName}"
OWNER_NAME="${settings.ownerName}"
OWNER_NUMBER="${settings.ownerNumber.replace(/\D/g, "")}"
PREFIX="${settings.prefix}"
AUTO_READ=${settings.autoRead ? "true" : "false"}
ALWAYS_ONLINE=${settings.alwaysOnline ? "true" : "false"}
PUBLIC_MODE=${settings.publicMode ? "true" : "false"}
ANTI_DELETE=${settings.antiDelete ? "true" : "false"}
WELCOME_MSG=${settings.welcomeMessage ? "true" : "false"}
PORT=3000
`;

  // Generate config.js block
  const configJsContent = `// SUNU-MD Bot Runtime Configuration
// Generated live via SUNU-MD Control Dashboard

const config = {
  botName: process.env.BOT_NAME || "${settings.botName}",
  ownerName: process.env.OWNER_NAME || "${settings.ownerName}",
  ownerPhone: process.env.OWNER_NUMBER || "${settings.ownerNumber.replace(/\D/g, "")}",
  prefix: process.env.PREFIX || "${settings.prefix}",
  options: {
    autoRead: process.env.AUTO_READ === "true" || ${settings.autoRead},
    alwaysOnline: process.env.ALWAYS_ONLINE === "true" || ${settings.alwaysOnline},
    publicMode: process.env.PUBLIC_MODE === "true" || ${settings.publicMode},
    antiDelete: process.env.ANTI_DELETE === "true" || ${settings.antiDelete},
    welcomeMsg: process.env.WELCOME_MSG === "true" || ${settings.welcomeMessage}
  },
  commandsDirectory: "./commands",
  databaseUrl: process.env.DATABASE_URL || "",
};

module.exports = config;
`;

  const copyToClipboard = (text: string, type: "env" | "config") => {
    navigator.clipboard.writeText(text);
    if (type === "env") {
      setCopiedEnv(true);
      setTimeout(() => setCopiedEnv(false), 2000);
    } else {
      setCopiedConfig(true);
      setTimeout(() => setCopiedConfig(false), 2000);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Settings Form Card */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="lg:col-span-5 bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl shadow-lg space-y-6"
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <Settings className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="text-white font-bold text-base">Config Customizer</h3>
              <p className="text-xs text-slate-400">Tailor bot execution options</p>
            </div>
          </div>
          <button
            id="btn-save-settings"
            onClick={handleSave}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              saveSuccess
                ? "bg-emerald-500/10 border-emerald-500/35 text-emerald-400"
                : "bg-slate-950/80 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-900"
            }`}
          >
            <Save className="w-3.5 h-3.5" />
            {saveSuccess ? "Saved!" : "Save Configuration"}
          </button>
        </div>

        <div className="space-y-4">
          {/* Text Settings */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                Bot Name
              </label>
              <input
                id="input-bot-name"
                type="text"
                value={settings.botName}
                onChange={(e) => handleTextChange("botName", e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 focus:border-emerald-500/60 rounded-xl text-white text-xs outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                Command Prefix
              </label>
              <input
                id="input-prefix"
                type="text"
                maxLength={2}
                value={settings.prefix}
                onChange={(e) => handleTextChange("prefix", e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 focus:border-emerald-500/60 rounded-xl text-white text-xs text-center font-mono outline-none transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                Owner Name
              </label>
              <input
                id="input-owner-name"
                type="text"
                value={settings.ownerName}
                onChange={(e) => handleTextChange("ownerName", e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 focus:border-emerald-500/60 rounded-xl text-white text-xs outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                Owner Mobile Number
              </label>
              <input
                id="input-owner-number"
                type="text"
                value={settings.ownerNumber}
                onChange={(e) => handleTextChange("ownerNumber", e.target.value)}
                placeholder="917012345678"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 focus:border-emerald-500/60 rounded-xl text-white text-xs outline-none transition-all"
              />
            </div>
          </div>

          {/* Toggle Switches */}
          <div className="border-t border-slate-800/80 pt-4 space-y-3.5">
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Functional Flags
            </span>

            {[
              { key: "autoRead", label: "Auto Read Status & Chats", desc: "Read WhatsApp messages immediately upon arrival" },
              { key: "alwaysOnline", label: "Always Online Status", desc: "Force WhatsApp account online indicator on linked device" },
              { key: "publicMode", label: "Public Mode Execution", desc: "Allows anyone in group or private to trigger bot commands" },
              { key: "antiDelete", label: "Anti-Delete Protection", desc: "Saves and triggers warning when chats/images get deleted" },
              { key: "welcomeMessage", label: "Dynamic Group Welcome", desc: "Greets new members automatically when added to groups" }
            ].map((flag) => {
              const val = settings[flag.key as keyof ConfigSettings] as boolean;
              return (
                <div key={flag.key} className="flex items-center justify-between p-2.5 bg-slate-950/40 border border-slate-800/50 rounded-xl">
                  <div className="space-y-0.5 max-w-[80%]">
                    <span className="text-white text-xs font-semibold block">{flag.label}</span>
                    <span className="text-[10px] text-slate-400 leading-tight block">{flag.desc}</span>
                  </div>
                  <button
                    id={`toggle-${flag.key}`}
                    type="button"
                    onClick={() => handleToggle(flag.key as keyof ConfigSettings)}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      val ? "bg-emerald-500" : "bg-slate-800"
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-slate-950 shadow-lg ring-0 transition duration-200 ease-in-out ${
                        val ? "translate-x-4" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Code Blocks / Exports Panel */}
      <div className="lg:col-span-7 space-y-6">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl shadow-lg space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h3 className="text-white font-bold text-sm flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-400" />
              Generated .env File
            </h3>
            <button
              id="btn-copy-env"
              onClick={() => copyToClipboard(envContent, "env")}
              className={`px-3 py-1.5 rounded-lg border text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition-all ${
                copiedEnv
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : "bg-slate-950 hover:bg-slate-900 border-slate-800 text-slate-300"
              }`}
            >
              {copiedEnv ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Copied Env
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Env Block
                </>
              )}
            </button>
          </div>
          
          <div className="relative">
            <pre className="p-4 bg-slate-950 border border-slate-850 rounded-xl text-[11px] font-mono text-emerald-300 overflow-x-auto max-h-[180px] leading-relaxed">
              {envContent}
            </pre>
          </div>
          <p className="text-[10px] text-slate-400 leading-normal">
            💡 <strong>Usage:</strong> Save this block as a file named <code>.env</code> in your GitHub repository root, or supply these exact variables inside Heroku, Koyeb, or Render config settings!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl shadow-lg space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h3 className="text-white font-bold text-sm flex items-center gap-2">
              <Code className="w-4 h-4 text-blue-400" />
              Generated config.js Block
            </h3>
            <button
              id="btn-copy-js"
              onClick={() => copyToClipboard(configJsContent, "config")}
              className={`px-3 py-1.5 rounded-lg border text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition-all ${
                copiedConfig
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : "bg-slate-950 hover:bg-slate-900 border-slate-800 text-slate-300"
              }`}
            >
              {copiedConfig ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Copied Config
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy JS Block
                </>
              )}
            </button>
          </div>

          <div className="relative">
            <pre className="p-4 bg-slate-950 border border-slate-850 rounded-xl text-[11px] font-mono text-blue-300 overflow-x-auto max-h-[180px] leading-relaxed">
              {configJsContent}
            </pre>
          </div>
          <p className="text-[10px] text-slate-400 leading-normal">
            💡 <strong>Usage:</strong> Save this block as a file named <code>config.js</code> in your WhatsApp bot project root. It handles fallback variables dynamically for safe node.js execution.
          </p>
        </motion.div>
      </div>
    </div>
  );
};
