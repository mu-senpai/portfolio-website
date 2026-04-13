"use client";
import { motion } from "framer-motion";
import { EXPERIENCES } from "@/lib/data";
import ExperienceCard from "@/components/ui/ExperienceCard";

export default function Experience() {
  return (
    <div className="w-[90%] mx-auto flex flex-col items-center py-10 sm:py-14 lg:py-16 2xl:py-20">
      <motion.div initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="flex flex-col items-center mb-10 sm:mb-12 xl:mb-16 2xl:mb-20">
        <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="badge bg-blue-500 border-blue-500 text-white badge-sm sm:badge-md 2xl:badge-lg mb-2 sm:mb-3 xl:mb-4 2xl:mb-5">Career Journey</motion.div>
        <h2 className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-center">Professional Experience</h2>
      </motion.div>
      <div className="w-full grid grid-cols-1 gap-8 sm:gap-10">
        {EXPERIENCES.map((e, i) => (<ExperienceCard key={e.company} experience={e} index={i} />))}
      </div>
    </div>
  );
}
