"use client";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface ProjectCardProps { images: string[]; title: string; id: string; keyTechnologies: string[]; }

export default function ProjectCard({ images, title, id, keyTechnologies }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollH, setScrollH] = useState(0);
  const animRef = useRef<number>(0);

  useEffect(() => {
    if (!containerRef.current) return;
    const c = containerRef.current;
    const img = c.querySelector("img");
    if (img) { const calc = () => setScrollH(img.scrollHeight - c.clientHeight); img.onload = calc; if (img.complete) calc(); }
  }, [images]);

  useEffect(() => {
    if (!containerRef.current || scrollH <= 0) return;
    const c = containerRef.current;
    if (animRef.current) cancelAnimationFrame(animRef.current);
    const start = c.scrollTop, target = isHovered ? scrollH : 0, dist = Math.abs(target - start);
    const dur = Math.max(4000, dist * 3), t0 = performance.now();
    const anim = (t: number) => { const p = Math.min((t - t0) / dur, 1); const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; c.scrollTop = start + (target - start) * e; if (p < 1) animRef.current = requestAnimationFrame(anim); };
    animRef.current = requestAnimationFrame(anim);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, [isHovered, scrollH]);

  return (
    <motion.div className="p-4 pb-10 h-full" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }} className="w-full h-full flex flex-col rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 shadow-[6px_6px_12px_#1e293b,-6px_-6px_12px_#2a3b50] hover:shadow-[10px_10px_20px_#1e293b,-10px_-10px_20px_#2a3b50] border border-gray-800 hover:border-gray-700 transition-all duration-300 overflow-hidden">
        <div ref={containerRef} className="relative w-full h-56 min-[1420px]:h-48 2xl:h-56 overflow-hidden overflow-y-auto scrollbar-hide rounded-t-2xl group" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images[0]} alt={title} className="w-full object-cover object-top" style={{ display: "block" }} />
        </div>
        <div className="w-full px-5 py-4 flex flex-col flex-grow">
          <motion.h3 className="text-xl 2xl:text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-3 2xl:mb-4">{title}</motion.h3>
          <div className="flex flex-wrap gap-2 mb-4 2xl:mb-5 flex-grow">
            {keyTechnologies.slice(0, 3).map((t, i) => (<motion.span key={i} whileHover={{ scale: 1.05 }} className="badge badge-sm bg-blue-500/10 text-blue-400 border-blue-500/30 hover:bg-blue-500/20 hover:border-blue-500/50 transition-all duration-200">{t}</motion.span>))}
            {keyTechnologies.length > 3 && <span className="badge badge-sm bg-gray-700 text-gray-300 border-gray-600">+{keyTechnologies.length - 3}</span>}
          </div>
          <Link href={`/project-details/${id}`} className="w-full"><motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full btn btn-sm btn-ghost bg-blue-500 text-white hover:bg-white hover:text-blue-500 border-none transition-all duration-300">View Details</motion.button></Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
