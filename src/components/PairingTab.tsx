import React, { useState } from "react";
import { Smartphone, Copy, Check, Info, RefreshCw, HelpCircle, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { PairingResponse } from "../types";

interface PairingTabProps {
  onLinkSuccess: (number: string) => void;
  linkedDevice: string | null;
}

export const PairingTab: React.FC<PairingTabProps> = ({ onLinkSuccess, linkedDevice }) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PairingResponse | null>(null);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setResult(null);

    if (!phoneNumber.trim()) {
      setErrorMsg("Please enter your WhatsApp phone number with country code.");
      return;
    }

    // Basic format filter
    const cleaned = phoneNumber.replace(/\D/g, "");
    if (cleaned.length < 8) {
      setErrorMsg("Please enter a valid phone number (including country code, e.g. +91XXXXXXXXXX or +1XXXXXXXXXX).");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/generate-pairing-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber: cleaned }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate pairing code.");
      }

      setResult(data);
      // Automatically triggers a linked phone representation inside the dashboard props
      onLinkSuccess(`+${cleaned}`);
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Configuration Form Card */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="lg:col-span-5 bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl shadow-lg space-y-6 flex flex-col justify-between"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-800 pb-3">
            <Smartphone className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="text-white font-bold text-base">Generate Pairing Code</h3>
              <p className="text-xs text-slate-400">Connect SUNU-MD to WhatsApp Web</p>
            </div>
          </div>

          <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
            WhatsApp Pairing Code generation allows you to host the bot remotely on cloud spaces without scanning a QR code from a computer. Enter your full WhatsApp number including your international country code.
          </p>

          <form onSubmit={handleGenerate} className="space-y-4 pt-2">
            <div>
              <label htmlFor="phoneNumber" className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wide">
                WhatsApp Phone Number
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">
                  +
                </span>
                <input
                  id="phoneNumber"
                  type="text"
                  placeholder="917012345678"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full pl-7 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 focus:border-emerald-500 rounded-xl text-white placeholder-slate-500 font-mono text-sm outline-none transition-all"
                  disabled={isLoading}
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-1.5">
                Include country code first (e.g., 91 for India, 1 for US) with no spaces or symbols.
              </p>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs">
                {errorMsg}
              </div>
            )}

            <button
              id="btn-pairing-submit"
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold rounded-xl text-xs tracking-wider uppercase shadow-lg shadow-emerald-500/15 transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4" />
                  Get Pairing Code
                </>
              )}
            </button>
          </form>
        </div>

        {linkedDevice && (
          <div className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl space-y-1.5">
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs">
              <Check className="w-4 h-4" />
              Active Integration Link
            </div>
            <p className="text-[11px] text-slate-300">
              The control dashboard is currently tracking logs and commands for <strong className="text-emerald-300">{linkedDevice}</strong>. Link another number above to switch tracks.
            </p>
          </div>
        )}
      </motion.div>

      {/* Results / Instructions Card */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="lg:col-span-7 bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl shadow-lg flex flex-col justify-between"
      >
        {result ? (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-950/80 border border-slate-800 p-5 rounded-2xl">
              <div>
                <span className="text-xs text-slate-400 block font-medium tracking-wider uppercase">Pairing Code</span>
                <span id="pairing-code" className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400 tracking-widest font-mono select-all">
                  {result.pairingCode}
                </span>
              </div>
              
              <button
                id="btn-copy-pairing-code"
                onClick={() => handleCopyCode(result.pairingCode)}
                className={`px-4 py-2.5 rounded-xl border font-semibold text-xs transition-all cursor-pointer flex items-center gap-2 ${
                  copied
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                    : "bg-slate-900 border-slate-700/80 text-white hover:bg-slate-800"
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied Code
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Pairing Code
                  </>
                )}
              </button>
            </div>

            <div className="space-y-4">
              <h3 className="text-white font-bold text-sm flex items-center gap-1.5">
                <Info className="w-4 h-4 text-blue-400" />
                Step-by-Step Instructions:
              </h3>
              
              <div className="space-y-3 pl-1">
                {result.instructions.map((step, idx) => (
                  <div key={idx} className="flex gap-3 text-xs md:text-sm text-slate-300">
                    <span className="flex items-center justify-center w-5 h-5 bg-slate-850 border border-slate-700/80 rounded-full text-slate-400 font-mono font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <span dangerouslySetInnerHTML={{ __html: step.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") }} />
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3.5 bg-blue-500/5 border border-blue-500/10 text-slate-300 rounded-xl text-xs leading-relaxed">
              <strong>💡 Pro Tip:</strong> Keep this dashboard active until the code is fully linked. Once linked, the simulated bot terminal will start outputting active WhatsApp session initialization protocols.
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-12 space-y-4">
            <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-full animate-pulse-slow">
              <Smartphone className="w-10 h-10 text-slate-500" />
            </div>
            <div className="max-w-md space-y-1.5">
              <h3 className="text-white font-bold text-base">Waiting for Phone Number</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Once you input your WhatsApp number on the left and submit, your pairing code will show up here along with instructions on how to bind it inside your WhatsApp mobile application.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-lg text-left pt-6">
              <div className="p-3.5 bg-slate-950/40 border border-slate-800/40 rounded-xl">
                <h4 className="text-white text-xs font-semibold mb-1 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> Zero Software Downloads
                </h4>
                <p className="text-[11px] text-slate-400">Generate pairing keys directly inside the browser environment cleanly.</p>
              </div>
              <div className="p-3.5 bg-slate-950/40 border border-slate-800/40 rounded-xl">
                <h4 className="text-white text-xs font-semibold mb-1 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> 100% Secure Baileys MD
                </h4>
                <p className="text-[11px] text-slate-400">Standard web protocol for safe WhatsApp connection with no password required.</p>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};
