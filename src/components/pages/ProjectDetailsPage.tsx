"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { FaCode, FaExternalLinkAlt, FaGithub, FaShareSquare } from "react-icons/fa";
import { GrWaypoint } from "react-icons/gr";
import { MdControlPoint } from "react-icons/md";
import Link from "next/link";
import Image from "next/image";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Project } from "@/types";

interface ProjectDetailsPageProps {
  project: Project;
}

/** Client-side project details page. Receives data from Server Component. */
export default function ProjectDetailsPage({ project }: ProjectDetailsPageProps) {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="w-full min-[1920px]:max-w-[120rem] mx-auto bg-gray-900 pt-20">
      <div className="w-full h-52 sm:h-64 xl:h-72 bg-[url('/project-details-bg.webp')] bg-cover bg-center relative z-0">
        <div className="absolute w-full h-full z-10 bg-gradient-to-br from-blue-900/95 via-blue-800/90 to-blue-900/95 flex flex-col items-center justify-center">
          <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }} className="w-full flex flex-col items-center pt-10 px-4">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }} className="badge bg-blue-500 border-blue-500 text-white badge-sm sm:badge-md 2xl:badge-lg mb-2 sm:mb-3 xl:mb-4 2xl:mb-5">{project.badge}</motion.div>
            <h1 className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-center">{project.title}</h1>
          </motion.div>
        </div>
      </div>
      <div className="w-[90%] mx-auto text-white py-10 lg:py-20">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }} className="w-full rounded-2xl overflow-hidden mb-12 sm:mb-16 lg:mb-20 shadow-[8px_8px_16px_#1e293b,-8px_-8px_16px_#2a3b50]">
          <Swiper modules={[Navigation, Pagination, Autoplay, EffectFade]} slidesPerView={1} loop navigation pagination={{ clickable: true }} autoplay={{ delay: 6000, disableOnInteraction: false }} effect="fade" key={project.images.length} className="w-full">
            {project.images.map((image, index) => (
              <SwiperSlide key={index}>
                <div className="relative w-full h-64 sm:h-72 md:h-96 lg:h-[33rem] xl:h-[35rem] 2xl:h-[42rem]">
                  <Image src={image} alt={`${project.title} screenshot ${index + 1}`} fill className="object-cover object-top" sizes="100vw" priority={index === 0} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-16">
          <div className="w-full lg:w-[48%] space-y-8 sm:space-y-10">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }} className="space-y-4">
              <h2 className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent font-tektur">{project.title}</h2>
              <p className="text-xs/relaxed sm:text-sm/relaxed xl:text-base/relaxed 2xl:text-lg/relaxed text-gray-300">{project.description}</p>
            </motion.div>
            {project.admin?.email && (
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }} className="p-6 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 shadow-[6px_6px_12px_#1e293b,-6px_-6px_12px_#2a3b50]">
                <h3 className="text-lg sm:text-xl xl:text-2xl 2xl:text-3xl font-semibold mb-4 text-blue-400 font-tektur">Admin Credentials</h3>
                <div className="space-y-2">
                  <p className="text-xs sm:text-sm xl:text-base 2xl:text-lg text-gray-300"><span className="font-semibold text-blue-400">Email:</span> <span className="text-gray-400">{project.admin.email}</span></p>
                  <p className="text-xs sm:text-sm xl:text-base 2xl:text-lg text-gray-300"><span className="font-semibold text-blue-400">Password:</span> <span className="text-gray-400">{project.admin.password}</span></p>
                </div>
              </motion.div>
            )}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }} className={`flex flex-col sm:flex-row gap-4 ${!project.githubLink ? "sm:justify-center" : ""}`}>
              {project.githubLink && (
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                  <Link href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-sm lg:btn-md w-full bg-transparent hover:bg-white text-white hover:text-gray-900 border-2 border-white rounded-xl transition-all duration-300"><FaGithub className="text-lg" />GitHub Repo<FaExternalLinkAlt className="text-xs" /></Link>
                </motion.div>
              )}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                <Link href={project.liveLink} target="_blank" rel="noopener noreferrer" className="btn btn-sm lg:btn-md w-full bg-blue-500 hover:bg-white hover:text-blue-500 text-white border-2 border-blue-500 hover:border-blue-600 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]"><FaShareSquare className="text-lg" />Live Project<FaExternalLinkAlt className="text-xs" /></Link>
              </motion.div>
            </motion.div>
          </div>
          <div className="w-full lg:w-[48%] space-y-8 sm:space-y-10">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}>
              <h3 className="text-lg sm:text-xl xl:text-2xl 2xl:text-3xl font-semibold mb-4 sm:mb-5 font-tektur text-blue-400">Technologies Used</h3>
              <div className="flex flex-wrap gap-3">
                {project.allTechnologies.map((tech, index) => (
                  <motion.span key={index} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.05, duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }} whileHover={{ scale: 1.1, rotate: 2 }} className="badge badge-sm sm:badge-md 2xl:badge-lg bg-blue-500/10 text-blue-400 border-blue-500/30 hover:bg-blue-500/20 hover:border-blue-500/50 transition-all duration-200 cursor-default">{tech}</motion.span>
                ))}
              </div>
            </motion.div>
            {[{ title: "Key Features", items: project.keyFeatures, Icon: GrWaypoint }, { title: "Challenges Faced", items: project.challenges, Icon: FaCode }, { title: "Future Plans", items: project.futurePlans, Icon: MdControlPoint }].map((section, sIdx) => (
              <motion.div key={section.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: (sIdx + 1) * 0.1 }}>
                <h3 className="text-lg sm:text-xl xl:text-2xl 2xl:text-3xl font-semibold mb-4 sm:mb-5 font-tektur text-blue-400">{section.title}</h3>
                <ul className="space-y-3 sm:space-y-4">
                  {section.items.map((item, index) => (
                    <motion.li key={index} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }} whileHover={{ x: 5 }} className="flex items-start gap-3 text-xs/relaxed sm:text-sm/relaxed xl:text-base/relaxed 2xl:text-lg/relaxed text-gray-300 p-3 rounded-lg hover:bg-gray-800/50 transition-all duration-300">
                      <section.Icon className="text-blue-500 mt-1 flex-shrink-0" /><span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
