"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import aboutMeImg from "@/assets/about_me.jpg";

export default function AboutMe() {
  const techs = ["Next.js", "TypeScript", "React", "Redux Toolkit", "RTK Query", "Tailwind CSS"];

  return (
    <div className="w-[90%] mx-auto py-10 sm:py-14 lg:py-16 2xl:py-20">
      <motion.div initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="flex flex-col items-center mb-12 sm:mb-14 md:mb-20">
        <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="badge bg-blue-500 border-blue-500 text-white badge-sm sm:badge-md 2xl:badge-lg mb-2 sm:mb-3 xl:mb-4 2xl:mb-5">About Me</motion.div>
        <h2 className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-center">Who I Am?</h2>
      </motion.div>
      <div className="flex flex-col-reverse 2xl:flex-row-reverse items-center justify-between gap-12 sm:gap-14 md:gap-20">
        <div className="w-full 2xl:w-[60%] space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">Abdulla Al Muhit</h3>
            <p className="text-base sm:text-lg text-blue-400 font-medium mb-2">Frontend Developer</p>
            <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-transparent rounded-full mb-6" />
          </motion.div>
          <div className="space-y-4 text-sm sm:text-base text-gray-300 leading-relaxed">
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>Based in <span className="text-white font-medium">Dhaka, Bangladesh</span>, I&apos;m a Frontend Developer with a Bachelor of Technology in Computer Science &amp; Engineering from Kalinga Institute of Industrial Technology, India — earned on a full-funded scholarship.</motion.p>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}>I specialize in building <span className="text-white font-medium">production-level web applications</span> using modern technologies including Next.js, TypeScript, Redux Toolkit, and RTK Query. My focus is on creating responsive, scalable, and user-centric interfaces that deliver exceptional user experiences.</motion.p>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }}>With hands-on experience in <span className="text-white font-medium">role-based dashboards</span>, CMS features, and dynamic UI components, I&apos;ve successfully delivered multiple production projects. My expertise spans state management, API integration, and crafting maintainable, performant code.</motion.p>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.5 }}>I thrive in collaborative environments, working closely with backend and UI/UX teams to transform ideas into seamless digital experiences. I&apos;m passionate about continuous learning and staying at the forefront of modern web development practices.</motion.p>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.6 }} className="pt-4 border-t border-gray-700">
            <p className="text-xs uppercase tracking-wider text-gray-400 mb-3">Core Technologies</p>
            <div className="flex flex-wrap gap-2">
              {techs.map((t, i) => (<motion.span key={t} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05, type: "spring", stiffness: 200 }} whileHover={{ scale: 1.05, y: -2 }} className="px-3 py-1.5 text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/30 rounded-lg">{t}</motion.span>))}
            </div>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} whileHover={{ scale: 1.05, rotate: 2, transition: { duration: 0.3 } }} className="w-[85%] sm:w-[65%] md:w-[60%] lg:w-[50%] 2xl:w-[35%] rounded-full border-4 border-blue-500 shadow-[10px_10px_20px_#1e293b,-10px_-10px_20px_#2a3b50] cursor-pointer overflow-hidden transition-all duration-300 hover:border-blue-400 hover:shadow-[12px_12px_24px_#1e293b,-12px_-12px_24px_#2a3b50]">
          <Image src={aboutMeImg} className="w-full rounded-full" alt="Abdulla Al Muhit - Frontend Developer" priority />
        </motion.div>
      </div>
    </div>
  );
}
