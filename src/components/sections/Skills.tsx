"use client";
import { motion } from "framer-motion";
import SkillCard from "@/components/ui/SkillCard";
import type { SkillCategory } from "@/types";
import cssLogo from "@/assets/logos/css.png";
import gsapLogo from "@/assets/logos/gsap.png";
import htmlLogo from "@/assets/logos/html.png";
import javascriptLogo from "@/assets/logos/javascript.png";
import motionLogo from "@/assets/logos/motion.png";
import nextjsLogo from "@/assets/logos/nextjs.png";
import reactLogo from "@/assets/logos/react.png";
import reduxLogo from "@/assets/logos/redux.png";
import tailwindLogo from "@/assets/logos/tailwind.png";
import typescriptLogo from "@/assets/logos/typescript.png";
import expressjsLogo from "@/assets/logos/expressjs.png";
import firebaseLogo from "@/assets/logos/firebase.png";
import jwtLogo from "@/assets/logos/JWT.png";
import mongodbLogo from "@/assets/logos/mongodb.png";
import mysqlLogo from "@/assets/logos/mysql.png";
import nodejsLogo from "@/assets/logos/nodejs.png";
import cLogo from "@/assets/logos/c.png";
import cppLogo from "@/assets/logos/cpp.png";
import gitLogo from "@/assets/logos/git.png";
import javaLogo from "@/assets/logos/java.png";

const cats: SkillCategory[] = [
  { title: "Frontend Development", skills: [{ name: "React", logo: reactLogo }, { name: "Next.js", logo: nextjsLogo }, { name: "TypeScript", logo: typescriptLogo }, { name: "JavaScript", logo: javascriptLogo }, { name: "Redux", logo: reduxLogo }, { name: "Tailwind CSS", logo: tailwindLogo }, { name: "HTML5", logo: htmlLogo }, { name: "CSS3", logo: cssLogo }, { name: "Motion", logo: motionLogo }, { name: "GSAP", logo: gsapLogo }] },
  { title: "Backend Development", skills: [{ name: "Node.js", logo: nodejsLogo }, { name: "Express.js", logo: expressjsLogo }, { name: "MongoDB", logo: mongodbLogo }, { name: "MySQL", logo: mysqlLogo }, { name: "Firebase", logo: firebaseLogo }, { name: "JWT", logo: jwtLogo }] },
  { title: "Tools & Languages", skills: [{ name: "Git", logo: gitLogo }, { name: "C", logo: cLogo }, { name: "C++", logo: cppLogo }, { name: "Java", logo: javaLogo }] },
];

export default function Skills() {
  return (
    <section className="w-[90%] mx-auto py-10 sm:py-14 lg:py-16 2xl:py-20">
      <motion.div initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="flex flex-col items-center mb-10 sm:mb-12 xl:mb-16 2xl:mb-20">
        <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="badge bg-blue-500 border-blue-500 text-white badge-sm sm:badge-md 2xl:badge-lg mb-2 sm:mb-3 xl:mb-4 2xl:mb-5">Tech Stack</motion.div>
        <h2 className="text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-center">Skills &amp; Expertise</h2>
      </motion.div>
      <div className="space-y-12 sm:space-y-14 lg:space-y-16">
        {cats.map((cat, ci) => (
          <motion.div key={cat.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: ci * 0.1, duration: 0.6 }}>
            <motion.h3 initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-xl sm:text-2xl lg:text-3xl font-semibold text-blue-400 mb-6 sm:mb-8">{cat.title}</motion.h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4 sm:gap-5 lg:gap-6">
              {cat.skills.map((s, si) => (<SkillCard key={s.name} name={s.name} logo={s.logo} index={si} />))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
