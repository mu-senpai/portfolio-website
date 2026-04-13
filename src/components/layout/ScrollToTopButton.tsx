"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function ScrollToTopButton() {
  const { isVisible, scrollProgress } = useScrollProgress(300);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button initial={{ opacity: 0, scale: 0, rotate: -180 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0, rotate: 180 }} transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }} whileHover={{ scale: 1.1, rotate: 5, transition: { duration: 0.2 } }} whileTap={{ scale: 0.9 }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed z-50 bottom-5 sm:bottom-10 lg:bottom-16 right-5 sm:right-10 lg:right-16 btn btn-circle bg-gray-900/80 backdrop-blur-xl hover:bg-blue-500 border-2 border-gray-700 hover:border-blue-500 text-gray-300 hover:text-white transition-colors duration-300 shadow-[4px_4px_12px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]" aria-label="Scroll to top" style={{ background: `conic-gradient(#3b82f6 ${scrollProgress}%, transparent ${scrollProgress}%)` }}>
          <div className="absolute inset-1 rounded-full bg-gray-900 flex items-center justify-center">
            <motion.div animate={{ y: [0, -3, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}><FaArrowUp size={20} /></motion.div>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
