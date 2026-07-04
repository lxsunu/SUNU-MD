import React, { useState } from "react";
import { Github, Copy, Check, Terminal, ExternalLink, ShieldAlert, Cpu, Heart } from "lucide-react";
import { motion } from "motion/react";
import { ConfigSettings } from "../types";

interface DeploymentTabProps {
  settings: ConfigSettings;
}

export const DeploymentTab: React.FC<DeploymentTabProps> = ({ settings }) => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(id);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const gitCommands = `# 1. Initialize local repository
git init

# 2. Add files
git add .

# 3. Commit your workspace
git commit -m "feat: initialize SUNU-MD v3.0.0 bot runtime"

# 4. Rename main branch
git branch -M main

# 5. Add your personal GitHub repository URL
git remote add origin https://github.com/sununath/sunu-md-bot.git

# 6. Push code safely to GitHub!
git push -u origin main`;

  const indexJsCode = `/**
 * SUNU-MD WhatsApp Bot Entry point
 * Main connection controller using Baileys multi-device library
 * Created by Sunu (Sununath)
 */

const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require("@whiskeysockets/baileys");
const { Boom } = require("@hapi/boom");
const config = require("./config");
const dotenv = require("dotenv");

dotenv.config();

async function startBot() {
  console.log("⚡ Starting SUNU-MD Multi-Device Bot Engine...");
  const { state, saveCreds } = await useMultiFileAuthState("auth_session");

  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: true,
    browser: ["SUNU-MD", "Safari", "3.0"],
    syncFullHistory: false
  });

  sock.ev.on("connection.update", (update) => {
    const { connection, lastDisconnect, qr } = update;
    
    if (qr) {
      console.log("👉 Scan this QR code or enter Pairing Code to authenticate!");
    }

    if (connection === "close") {
      const shouldReconnect = (lastDisconnect.error instanceof Boom) 
        ? lastDisconnect.error.output.statusCode !== DisconnectReason.loggedOut 
        : true;
      
      console.log("🛰️ Connection closed. Reconnecting: ", shouldReconnect);
      if (shouldReconnect) {
        startBot();
      }
    } else if (connection === "open") {
      console.log("🟢 SUNU-MD connected successfully to WhatsApp!");
      console.log("👤 Bot Name:", config.botName);
      console.log("👑 Owner Name:", config.ownerName);
    }
  });

  sock.ev.on("messages.upsert", async (m) => {
    if (m.type !== "notify") return;
    const msg = m.messages[0];
    if (!msg.message || msg.key.fromMe) return;

    const from = msg.key.remoteJid;
    const messageContent = msg.message.conversation || msg.message.extendedTextMessage?.text || "";
    
    if (messageContent.startsWith(config.prefix)) {
      const command = messageContent.slice(config.prefix.length).trim().toLowerCase().split(" ")[0];
      console.log(\`[COMMAND] Received command: \${command} from \${from}\`);
      
      // Basic response simulator inside Baileys socket
      if (command === "ping") {
        await sock.sendMessage(from, { text: "🟢 *PONG!* SUNU-MD engine active." });
      } else if (command === "alive") {
        await sock.sendMessage(from, { text: \`👋 *Hey!* I am alive. Running as \${config.botName}.\` });
      }
    }
  });

  sock.ev.on("creds.update", saveCreds);
}

startBot();`;

  const packageJsonCode = `{
  "name": "sunu-md-bot",
  "version": "3.0.0",
  "description": "Powerful WA multi-device assistant bot",
  "main": "index.js",
  "scripts": {
    "start": "node index.js"
  },
  "dependencies": {
    "@whiskeysockets/baileys": "^6.6.0",
    "@hapi/boom": "^10.0.1",
    "dotenv": "^16.3.1",
    "qrcode-terminal": "^0.12.0",
    "axios": "^1.6.2"
  }
}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Instructions Manual */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="lg:col-span-5 bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl shadow-lg space-y-6 flex flex-col justify-between"
      >
        <div className="space-y-5">
          <div className="flex items-center gap-2.5 border-b border-slate-800 pb-3">
            <Github className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="text-white font-bold text-base">GitHub & Deployment Hub</h3>
              <p className="text-xs text-slate-400">Push to GitHub in 3 steps</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex gap-3 text-xs md:text-sm">
              <span className="flex items-center justify-center w-6 h-6 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded-full text-xs shrink-0 mt-0.5">
                1
              </span>
              <div>
                <strong className="text-white block font-semibold">Create Repository on GitHub</strong>
                <span className="text-slate-400 text-xs">Create a new public or private repository named <code>sunu-md-bot</code> on your GitHub profile. Do not initialize with README.md.</span>
              </div>
            </div>

            <div className="flex gap-3 text-xs md:text-sm">
              <span className="flex items-center justify-center w-6 h-6 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded-full text-xs shrink-0 mt-0.5">
                2
              </span>
              <div>
                <strong className="text-white block font-semibold">Export Code Files</strong>
                <span className="text-slate-400 text-xs">Copy the pre-generated file blocks on the right (<code>index.js</code>, <code>package.json</code>, and your personalized <code>.env</code> settings) into your local folder.</span>
              </div>
            </div>

            <div className="flex gap-3 text-xs md:text-sm">
              <span className="flex items-center justify-center w-6 h-6 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold rounded-full text-xs shrink-0 mt-0.5">
                3
              </span>
              <div>
                <strong className="text-white block font-semibold">Push via Git Commands</strong>
                <span className="text-slate-400 text-xs">Open your local system terminal inside that folder, initialize git, bind origin, commit and push!</span>
              </div>
            </div>
          </div>

          {/* Git Terminal Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Git Push Instructions</span>
              <button
                id="btn-copy-git-commands"
                onClick={() => copyToClipboard(gitCommands, "git")}
                className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 cursor-pointer transition-all"
              >
                {copiedSection === "git" ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Code
                  </>
                )}
              </button>
            </div>
            <pre className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-[10px] font-mono text-slate-300 overflow-x-auto leading-relaxed">
              {gitCommands}
            </pre>
          </div>
        </div>

        <div className="pt-4 mt-4 border-t border-slate-800/80 space-y-3.5">
          <div className="flex gap-3 items-center p-3 bg-blue-500/5 border border-blue-500/10 rounded-xl">
            <ShieldAlert className="w-5 h-5 text-blue-400 shrink-0" />
            <p className="text-[10px] text-slate-300 leading-normal">
              <strong>Security Caution:</strong> Never push your active <code>session_id</code> or your real <code>.env</code> secrets to a public GitHub repository. Store them securely inside your target hosting server environment instead!
            </p>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
            <span>SUNU-MD v3.0.0 created with</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            <span>by Sununath</span>
          </div>
        </div>
      </motion.div>

      {/* Exporter Section */}
      <div className="lg:col-span-7 space-y-6">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl shadow-lg space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div>
              <h3 className="text-white font-bold text-sm">Deployment Entry Point (index.js)</h3>
              <p className="text-[10px] text-slate-400">The core file managing WhatsApp Baileys MD sockets</p>
            </div>
            <button
              id="btn-copy-entry"
              onClick={() => copyToClipboard(indexJsCode, "entry")}
              className={`px-3 py-1.5 rounded-lg border text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition-all ${
                copiedSection === "entry"
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : "bg-slate-950 hover:bg-slate-900 border-slate-800 text-slate-300"
              }`}
            >
              {copiedSection === "entry" ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Code
                </>
              )}
            </button>
          </div>

          <pre className="p-4 bg-slate-950 border border-slate-850 rounded-xl text-[10px] font-mono text-slate-300 overflow-x-auto max-h-[220px] leading-relaxed">
            {indexJsCode}
          </pre>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl shadow-lg space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div>
              <h3 className="text-white font-bold text-sm">Deployment manifest (package.json)</h3>
              <p className="text-[10px] text-slate-400">Standard npm declarations to run the server online</p>
            </div>
            <button
              id="btn-copy-manifest"
              onClick={() => copyToClipboard(packageJsonCode, "manifest")}
              className={`px-3 py-1.5 rounded-lg border text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition-all ${
                copiedSection === "manifest"
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : "bg-slate-950 hover:bg-slate-900 border-slate-800 text-slate-300"
              }`}
            >
              {copiedSection === "manifest" ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Code
                </>
              )}
            </button>
          </div>

          <pre className="p-4 bg-slate-950 border border-slate-850 rounded-xl text-[10px] font-mono text-blue-300 overflow-x-auto max-h-[140px] leading-relaxed">
            {packageJsonCode}
          </pre>
        </motion.div>
      </div>
    </div>
  );
};
