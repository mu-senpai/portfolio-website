"use client";
import { motion } from "framer-motion";
import Image, { type StaticImageData } from "next/image";

interface SkillCardProps { name: string; logo: StaticImageData; index: number; }

export default function SkillCard({ name, logo, index }: SkillCardProps) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.05, duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }} whileHover={{ scale: 1.08, y: -5 }} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 hover:border-gray-600 shadow-[4px_4px_8px_#1e293b,-4px_-4px_8px_#2a3b50] hover:shadow-[6px_6px_12px_#1e293b,-6px_-6px_12px_#2a3b50] transition-all duration-300 cursor-default">
      <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center"><Image src={logo} alt={name} className="w-full h-full object-contain" /></div>
      <span className="text-xs sm:text-sm text-gray-300 font-medium text-center">{name}</span>
    </motion.div>
  );
}
