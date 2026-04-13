"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { useAppDispatch } from "@/store/hooks";
import { scrollToSection } from "@/store/slices/navigationSlice";
import { NAV_ITEMS } from "@/lib/data";
import type { SectionKey } from "@/types";
import logoWhite from "@/assets/logo_white.png";

interface NavbarProps { isScrolled: boolean; }

export default function Navbar({ isScrolled }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const { isVisible } = useScrollDirection();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => { setIsMenuOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [isMenuOpen]);

  const handleScrollToSection = (sectionKey: SectionKey) => {
    setIsMenuOpen(false);
    if (pathname !== "/") { router.push(`/#${sectionKey}`); return; }
    const el = document.getElementById(sectionKey);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    dispatch(scrollToSection(sectionKey));
  };

  const topLine = { closed: { rotate: 0, y: 0 }, open: { rotate: 45, y: 8 } };
  const midLine = { closed: { opacity: 1 }, open: { opacity: 0 } };
  const botLine = { closed: { rotate: 0, y: 0 }, open: { rotate: -45, y: -8 } };
  const menuVar = { closed: { opacity: 0, transition: { duration: 0.3, when: "afterChildren" as const } }, open: { opacity: 1, transition: { duration: 0.3, when: "beforeChildren" as const, staggerChildren: 0.1 } } };
  const itemVar = { closed: { opacity: 0, y: 20 }, open: { opacity: 1, y: 0 } };

  return (
    <>
      <nav className={`fixed top-0 w-full min-[1920px]:w-[120rem] mx-auto transition-all duration-300 z-50 ${isMenuOpen ? "bg-transparent" : isScrolled ? "bg-gray-900/95 backdrop-blur-lg shadow-lg" : "bg-transparent"} ${isVisible ? "translate-y-0" : "-translate-y-full"}`}>
        <div className="w-[98%] mx-auto flex justify-between items-center px-4 py-2 sm:py-3">
          <Link href="/" className="w-40 xl:w-48 h-12 xl:h-14 z-50">
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
              <Image src={logoWhite} className="w-full h-auto" alt="Abdulla Al Muhit Logo" priority />
            </motion.div>
          </Link>
          <ul className="hidden lg:flex lg:space-x-5 xl:space-x-6 items-center">
            {NAV_ITEMS.map((item, i) => (
              <motion.li key={i}><motion.button onClick={() => handleScrollToSection(item.key)} whileHover={{ scale: 1.05, color: "#60A5FA" }} whileTap={{ scale: 0.95 }} className="px-3 py-2 font-medium text-white transition-colors duration-300">{item.label}</motion.button></motion.li>
            ))}
          </ul>
          <motion.button className="flex lg:hidden flex-col justify-center items-center w-10 h-10 z-50 relative" onClick={() => setIsMenuOpen(!isMenuOpen)} whileTap={{ scale: 0.9 }} aria-label="Toggle menu">
            <motion.span variants={topLine} animate={isMenuOpen ? "open" : "closed"} className="w-6 h-0.5 bg-white mb-1.5 rounded-full" transition={{ duration: 0.3 }} />
            <motion.span variants={midLine} animate={isMenuOpen ? "open" : "closed"} className="w-6 h-0.5 bg-white mb-1.5 rounded-full" transition={{ duration: 0.3 }} />
            <motion.span variants={botLine} animate={isMenuOpen ? "open" : "closed"} className="w-6 h-0.5 bg-white rounded-full" transition={{ duration: 0.3 }} />
          </motion.button>
        </div>
      </nav>
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed top-0 left-0 right-0 h-dvh bg-black/50 backdrop-blur-sm z-40 lg:hidden" onClick={() => setIsMenuOpen(false)} />
            <motion.div variants={menuVar} initial="closed" animate="open" exit="closed" className="fixed top-0 left-0 right-0 h-dvh z-40 flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 lg:hidden">
              <div className="w-full max-w-md px-8">
                <ul className="space-y-4">
                  {NAV_ITEMS.map((item, i) => (
                    <motion.li key={i} variants={itemVar} className="overflow-hidden">
                      <motion.button onClick={() => handleScrollToSection(item.key)} whileHover={{ x: 10, scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full text-left text-xl sm:text-2xl font-semibold py-3 px-4 rounded-xl text-white hover:text-blue-400 hover:bg-gray-800/50 transition-all duration-300">
                        <span className="flex items-center gap-3"><span className="text-blue-500 text-lg">{String(i + 1).padStart(2, "0")}</span>{item.label}</span>
                      </motion.button>
                    </motion.li>
                  ))}
                </ul>
                <motion.div variants={itemVar} className="mt-10 pt-6 border-t border-gray-700"><p className="text-gray-400 text-sm text-center">Let&apos;s build something amazing together</p></motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
