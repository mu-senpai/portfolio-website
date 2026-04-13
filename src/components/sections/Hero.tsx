"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import { Typewriter } from "react-simple-typewriter";
import { SOCIAL_URLS } from "@/lib/data";
import type { SocialLink } from "@/types";

const socialLinks: SocialLink[] = [
  { icon: FaGithub, url: SOCIAL_URLS.github, label: "GitHub" },
  { icon: FaLinkedin, url: SOCIAL_URLS.linkedin, label: "LinkedIn" },
  { icon: FaFacebook, url: SOCIAL_URLS.facebook, label: "Facebook" },
  { icon: FaInstagram, url: SOCIAL_URLS.instagram, label: "Instagram" },
];

const containerVar = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } } };
const itemVar = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } } };
const socialVar = { hidden: { opacity: 0, scale: 0 }, visible: (i: number) => ({ opacity: 1, scale: 1, transition: { delay: i * 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] } }), hover: { scale: 1.2, rotate: [0, -10, 10, -10, 0], transition: { duration: 0.5 } } };
const btnVar = { hidden: { opacity: 0, y: 20 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.8 + i * 0.15, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } }), hover: { scale: 1.05, transition: { duration: 0.2 } }, tap: { scale: 0.95 } };
const codeBlockVar = { hidden: { opacity: 0, scale: 0.95, rotateY: -15 }, visible: { opacity: 1, scale: 1, rotateY: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } } };
const codeLineVar = { hidden: { opacity: 0, x: -20 }, visible: (i: number) => ({ opacity: 1, x: 0, transition: { delay: 0.3 + i * 0.08, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } }) };

export default function Hero() {
  const codeRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(codeRef, { once: true, amount: 0.3 });

  return (
    <div className="w-full min-h-[700px] 2xl:min-h-[850px] flex items-center justify-center">
      <div className="w-[85%] sm:w-[90%] mx-auto flex flex-col xl:flex-row items-center justify-between gap-10 xl:gap-16 py-6 sm:py-8">
        <motion.div variants={containerVar} initial="hidden" animate="visible" className="w-full xl:w-[55%]">
          <motion.h2 variants={itemVar} className="text-xl sm:text-2xl xl:text-3xl 2xl:text-4xl text-left font-semibold mb-1 sm:mb-2">Hello, I&apos;m</motion.h2>
          <motion.h1 variants={itemVar} className="text-4xl sm:text-5xl lg:text-[3.6rem] 2xl:text-7xl font-tektur text-left text-blue-500 font-semibold mb-4 sm:mb-6">ABDULLA AL MUHIT</motion.h1>
          <motion.h2 variants={itemVar} className="text-xl sm:text-2xl xl:text-3xl 2xl:text-4xl text-gray-300 text-left font-tektur font-semibold mb-6">
            <Typewriter words={["Frontend Developer", "Tech Enthusiast", "Problem Solver"]} loop={false} cursor cursorStyle="|" typeSpeed={120} deleteSpeed={100} delaySpeed={1000} />
          </motion.h2>
          <motion.div variants={itemVar} className="flex gap-4 sm:gap-5 md:gap-6 lg:gap-7 2xl:gap-8 my-8 sm:my-10 lg:my-12 2xl:my-14">
            {socialLinks.map((s, i) => (
              <motion.div key={s.label} custom={i} variants={socialVar} initial="hidden" animate="visible" whileHover="hover" whileTap={{ scale: 0.9 }}>
                <Link href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}><s.icon className="text-gray-300 hover:text-white transition-colors" style={{ fontSize: "calc(1rem + 1vw)" }} /></Link>
              </motion.div>
            ))}
          </motion.div>
          <div className="w-full md:w-auto flex items-center justify-between md:justify-start gap-0 md:gap-4">
            <motion.div custom={0} variants={btnVar} initial="hidden" animate="visible" whileHover="hover" whileTap="tap" className="w-[48%] md:w-auto">
              <Link href="https://drive.google.com/file/d/1LuiaYOoILGXdpgBFYbZbAQOvra95ziUo/view?usp=drive_link" target="_blank" className="btn btn-sm w-full sm:btn-md md:w-32 btn-ghost border border-white text-white hover:text-blue-500 hover:bg-white">Get Resume</Link>
            </motion.div>
            <motion.button custom={1} variants={btnVar} initial="hidden" animate="visible" whileHover="hover" whileTap="tap" onClick={() => document.getElementById("Contact")?.scrollIntoView({ behavior: "smooth", block: "start" })} className="btn btn-sm w-[48%] sm:btn-md md:w-32 btn-ghost bg-blue-500 text-white hover:bg-white hover:text-blue-500 hover:border-2">Let&apos;s Talk</motion.button>
          </div>
        </motion.div>
        <motion.div ref={codeRef} variants={codeBlockVar} initial="hidden" animate={isInView ? "visible" : "hidden"} className="w-full xl:w-[42%] flex items-center justify-center xl:justify-end" style={{ perspective: 1000 }}>
          <div className="relative rounded-lg border-2 border-blue-500 bg-[#263238] shadow-[10px_10px_20px_#1e293b,-10px_-10px_20px_#2a3b50]">
            <div className="px-4 lg:px-8 py-5"><div className="flex flex-row space-x-2">{[0,1,2].map(i => (<motion.div key={i} custom={i} variants={codeLineVar} initial="hidden" animate={isInView ? "visible" : "hidden"} className={`h-3 w-3 rounded-full ${i===0?"bg-red-400":i===1?"bg-orange-400":"bg-green-200"}`} />))}</div></div>
            <div className="overflow-hidden border-t-[2px] border-blue-500 px-4 lg:px-8 py-4 lg:py-8">
              <code className="font-mono text-xs md:text-sm lg:text-base">
                {[
                  <><span className="mr-2 text-pink-500">const</span><span className="mr-2 text-white">profile</span><span className="mr-2 text-pink-500">=</span><span className="text-gray-400">{"{"}</span></>,
                  <><span className="ml-4 lg:ml-8 mr-2 text-white">name:</span><span className="text-gray-400">&apos;</span><span className="text-amber-300">Abdulla Al Muhit</span><span className="text-gray-400">&apos;,</span></>,
                  <><span className="ml-4 lg:ml-8 mr-2 text-white">title:</span><span className="text-gray-400">&apos;</span><span className="text-amber-300">Frontend Developer</span><span className="text-gray-400">&apos;,</span></>,
                  <><span className="ml-4 lg:ml-8 mr-2 text-white">skills:</span><span className="text-gray-400">[</span><span className="text-amber-300">&apos;React&apos;</span><span className="text-gray-400">, </span><span className="text-amber-300">&apos;Next.js&apos;</span><span className="text-gray-400">, </span><span className="text-amber-300">&apos;TypeScript&apos;</span><span className="text-gray-400">, </span><span className="text-amber-300">&apos;Redux Toolkit&apos;</span><span className="text-gray-400">, </span><span className="text-amber-300">&apos;RTK Query&apos;</span><span className="text-gray-400">, </span><span className="text-amber-300">&apos;Node&apos;</span><span className="text-gray-400">, </span><span className="text-amber-300">&apos;Express&apos;</span><span className="text-gray-400">, </span><span className="text-amber-300">&apos;MongoDB&apos;</span><span className="text-gray-400">, </span><span className="text-amber-300">&apos;Mongoose&apos;</span><span className="text-gray-400">, </span><span className="text-amber-300">&apos;GSAP&apos;</span><span className="text-gray-400">, </span><span className="text-amber-300">&apos;Motion&apos;</span><span className="text-gray-400">, </span><span className="text-amber-300">&apos;JavaScript&apos;</span><span className="text-gray-400">, </span><span className="text-amber-300">&apos;Git&apos;</span><span className="text-gray-400">, </span><span className="text-amber-300">&apos;Firebase&apos;</span><span className="text-gray-400">],</span></>,
                  <><span className="ml-4 lg:ml-8 mr-2 text-white">hardWorker:</span><span className="text-orange-400">true</span><span className="text-gray-400">,</span></>,
                  <><span className="ml-4 lg:ml-8 mr-2 text-white">quickLearner:</span><span className="text-orange-400">true</span><span className="text-gray-400">,</span></>,
                  <><span className="ml-4 lg:ml-8 mr-2 text-white">problemSolver:</span><span className="text-orange-400">true</span><span className="text-gray-400">,</span></>,
                  <><span className="ml-4 lg:ml-8 mr-2 text-green-400">hireable:</span><span className="text-orange-400">function</span><span className="text-gray-400">() {"{"}</span></>,
                  <><span className="ml-8 lg:ml-16 mr-2 text-orange-400">return</span><span className="text-gray-400">(</span></>,
                  <><span className="ml-12 lg:ml-24 text-cyan-400">this.</span><span className="mr-2 text-white">hardWorker</span><span className="text-amber-300">&amp;&amp;</span></>,
                  <><span className="ml-12 lg:ml-24 text-cyan-400">this.</span><span className="mr-2 text-white">problemSolver</span><span className="text-amber-300">&amp;&amp;</span></>,
                  <><span className="ml-12 lg:ml-24 text-cyan-400">this.</span><span className="mr-2 text-white">skills.length</span><span className="mr-2 text-amber-300">&gt;=</span><span className="text-orange-400">5</span></>,
                  <><span className="ml-8 lg:ml-16 mr-2 text-gray-400">);</span></>,
                  <><span className="ml-4 lg:ml-8 text-gray-400">{"};"}</span></>,
                  <><span className="text-gray-400">{"};"}</span></>,
                ].map((line, i) => (
                  <motion.div key={i} custom={i} variants={codeLineVar} initial="hidden" animate={isInView ? "visible" : "hidden"}>{line}</motion.div>
                ))}
              </code>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
