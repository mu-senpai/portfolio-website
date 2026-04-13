"use client";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import ProjectCard from "@/components/ui/ProjectCard";
import type { Project } from "@/types";

export default function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([]);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => { fetch("/projects.json").then(r => r.json()).then((d: Project[]) => setProjects(d)).catch(e => console.error("Error:", e)); }, []);

  return (
    <section className="w-[94%] lg:w-[93%] 2xl:w-[92%] mx-auto py-10 sm:py-14 lg:py-16 2xl:py-20">
      <motion.div initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="flex flex-col items-center mb-10 sm:mb-12 xl:mb-16 2xl:mb-20">
        <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="badge bg-blue-500 border-blue-500 text-white badge-sm sm:badge-md 2xl:badge-lg mb-2 sm:mb-3 xl:mb-4 2xl:mb-5">Portfolio</motion.div>
        <h2 className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-center">Recent Projects</h2>
      </motion.div>
      <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }} transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }} className="w-full">
        <Swiper modules={[Navigation, Pagination, Autoplay]} slidesPerView={1} spaceBetween={20} loop navigation pagination={{ clickable: true }} autoplay={{ delay: 8000, disableOnInteraction: false }} key={projects.length} breakpoints={{ 640: { slidesPerView: 2, spaceBetween: 20 }, 1024: { slidesPerView: 3, spaceBetween: 24 }, 1420: { slidesPerView: 4, spaceBetween: 24 } }} className="w-full pb-12">
          {projects.map(p => (<SwiperSlide key={p.id} className="flex justify-center"><ProjectCard id={p.id} images={p.images} title={p.title} keyTechnologies={p.keyTechnologies} /></SwiperSlide>))}
        </Swiper>
      </motion.div>
    </section>
  );
}
