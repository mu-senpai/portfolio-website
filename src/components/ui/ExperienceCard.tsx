"use client";
import { motion } from "framer-motion";
import { FaBriefcase, FaCalendarAlt } from "react-icons/fa";
import type { WorkExperience } from "@/types";

interface ExperienceCardProps { experience: WorkExperience; index: number; }

export default function ExperienceCard({ experience, index }: ExperienceCardProps) {
  const cardVar = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] } } };
  return (
    <motion.div variants={cardVar} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)", transition: { duration: 0.3 } }} className="group relative overflow-hidden p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-gray-800 via-gray-800 to-gray-900 border border-gray-700 hover:border-blue-500/50 shadow-[6px_6px_12px_#1e293b,-6px_-6px_12px_#2a3b50] transition-all duration-300">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:via-transparent group-hover:to-purple-500/5 transition-all duration-500 rounded-2xl" />
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">{experience.role}</h3>
            <div className="flex items-center gap-2 mb-2"><FaBriefcase className="text-blue-500 flex-shrink-0" size={16} /><p className="text-blue-400 font-semibold text-base sm:text-lg">{experience.company}</p></div>
          </div>
          <motion.div whileHover={{ scale: 1.1, rotate: 10 }} className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/30 group-hover:bg-blue-500/20 group-hover:border-blue-500/50 transition-all duration-300"><FaBriefcase className="text-blue-500" size={24} /></motion.div>
        </div>
        <div className="flex items-center gap-2 text-gray-400 text-sm mb-4 pb-4 border-b border-gray-700"><FaCalendarAlt className="flex-shrink-0" /><span>{experience.duration}</span></div>
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-5">{experience.description}</p>
        {experience.achievements.length > 0 && (
          <div className="space-y-3 mb-5">
            <h4 className="text-blue-400 text-sm font-semibold uppercase tracking-wider flex items-center gap-2"><span className="w-8 h-0.5 bg-blue-500" />Key Highlights</h4>
            <ul className="space-y-2">
              {experience.achievements.map((a, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 + i * 0.1 }} className="flex items-start gap-3 text-gray-300 text-sm group/item hover:text-white transition-colors">
                  <span className="text-blue-500 mt-1.5 flex-shrink-0"><svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor"><circle cx="4" cy="4" r="4" /></svg></span><span className="flex-1">{a}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        )}
        {experience.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((t, i) => (
              <motion.span key={i} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.1 + i * 0.05, type: "spring", stiffness: 200 }} whileHover={{ scale: 1.05, y: -2 }} className="px-3 py-1.5 text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/30 rounded-lg hover:bg-blue-500/20 hover:border-blue-500/50 transition-all cursor-default">{t}</motion.span>
            ))}
          </div>
        )}
      </div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
}
