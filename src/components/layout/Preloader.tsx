"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import { PRELOADER_COMMANDS } from "@/lib/data";
import logoWhite from "@/assets/logo_white.png";

interface PreloaderProps { onLoadComplete: () => void; }

export default function Preloader({ onLoadComplete }: PreloaderProps) {
  const [commandIndex, setCommandIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    const setFH = () => document.documentElement.style.setProperty("--vh", `${window.innerHeight * 0.01}px`);
    setFH(); window.addEventListener("resize", setFH);
    return () => window.removeEventListener("resize", setFH);
  }, []);

  useEffect(() => {
    if (commandIndex < PRELOADER_COMMANDS.length) {
      const cmd = PRELOADER_COMMANDS[commandIndex];
      const t = setTimeout(() => setCommandIndex((p) => p + 1), cmd?.duration ?? 1000);
      return () => clearTimeout(t);
    }
    const a = setTimeout(() => setShowLogo(true), 300);
    const b = setTimeout(() => onLoadComplete(), 2500);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [commandIndex, onLoadComplete]);

  useEffect(() => {
    const dur = PRELOADER_COMMANDS.reduce((a, c) => a + c.duration, 0);
    const iv = setInterval(() => setProgress((p) => { if (p >= 100) { clearInterval(iv); return 100; } return p + 100 / (dur / 50); }), 50);
    return () => clearInterval(iv);
  }, []);

  return (
    <motion.div className="fixed inset-0 z-[9999] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: "easeInOut" }}>
      <AnimatePresence mode="wait">
        {!showLogo ? (
          <motion.div key="terminal" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)", transition: { duration: 0.6, ease: "easeInOut" } }} transition={{ duration: 0.5 }} className="flex items-center justify-center h-full p-4 w-full">
            <div className="w-full max-w-3xl bg-gray-900 rounded-2xl shadow-2xl border border-gray-700 overflow-hidden">
              <div className="bg-gray-800 px-4 py-3 flex items-center gap-2 border-b border-gray-700">
                <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500" /><div className="w-3 h-3 rounded-full bg-yellow-500" /><div className="w-3 h-3 rounded-full bg-green-500" /></div>
                <span className="text-gray-400 text-sm ml-2 font-mono">terminal - muhit&apos;s portfolio</span>
              </div>
              <div className="p-6 sm:p-8 h-[400px] sm:h-[450px] flex flex-col justify-between">
                <div className="space-y-3 flex-grow overflow-hidden">
                  {PRELOADER_COMMANDS.slice(0, commandIndex).map((cmd, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease: "easeOut" }} className="flex items-start gap-2 text-sm sm:text-base font-mono">
                      <span className="text-green-400 flex-shrink-0">➜</span><span className="text-gray-300">{cmd.text}</span>
                      {i === commandIndex - 1 && commandIndex < PRELOADER_COMMANDS.length && (<motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.8, repeat: Infinity }} className="w-2 h-5 bg-green-400 inline-block ml-1" />)}
                    </motion.div>
                  ))}
                </div>
                <div className="space-y-2 mt-6">
                  <div className="flex justify-between items-center text-xs font-mono text-gray-400"><span>Loading...</span><span className="text-green-400">{Math.floor(progress)}%</span></div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden border border-gray-700"><motion.div className="h-full bg-gradient-to-r from-green-500 to-blue-500 rounded-full" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.1 }} /></div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div key="logo" initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="flex items-center justify-center h-full">
            <motion.div animate={{ opacity: [0.8, 1, 0.8], scale: [1, 1.02, 1] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
              <Image src={logoWhite} alt="Logo" className="w-64 sm:w-80 lg:w-96 h-auto" priority />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
