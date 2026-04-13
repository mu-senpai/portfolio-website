"use client";

import { motion } from "framer-motion";
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import { SOCIAL_URLS } from "@/lib/data";
import type { SectionKey, SocialLink } from "@/types";
import logoWhite from "@/assets/logo_white.png";

const socialLinks: SocialLink[] = [
  { icon: FaGithub, url: SOCIAL_URLS.github, label: "GitHub" },
  { icon: FaLinkedin, url: SOCIAL_URLS.linkedin, label: "LinkedIn" },
  { icon: FaFacebook, url: SOCIAL_URLS.facebook, label: "Facebook" },
  { icon: FaInstagram, url: SOCIAL_URLS.instagram, label: "Instagram" },
];

const footerLinks: { label: string; key: SectionKey }[] = [
  { label: "About Me", key: "AboutMe" },
  { label: "Skills", key: "Skills" },
  { label: "Projects", key: "Projects" },
];

export default function Footer() {
  const handleScroll = (key: SectionKey) => {
    document.getElementById(key)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="bg-gray-900 text-white shadow-[0px_-6px_12px_rgba(30,41,59,0.5),0px_-6px_12px_rgba(42,59,80,0.5)]">
      <footer className="footer grid-cols-1 md:grid-cols-4 px-8 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12 xl:py-14">
        <aside className="md:col-span-2">
          <Link href="/" className="inline-block"><Image src={logoWhite} className="w-48 xl:w-56 h-auto" alt="Abdulla Al Muhit - Frontend Developer Logo" /></Link>
          <p className="text-gray-400 text-sm sm:text-base max-w-xs">Frontend developer crafting seamless web experiences with modern technologies.</p>
        </aside>
        <nav className="flex flex-col gap-3">
          <h6 className="text-lg font-semibold text-white mb-2">Quick Links</h6>
          {footerLinks.map((link) => (<button key={link.key} onClick={() => handleScroll(link.key)} className="text-gray-400 hover:text-white text-left text-sm sm:text-base transition-colors duration-300">{link.label}</button>))}
        </nav>
        <nav className="flex flex-col gap-4">
          <h6 className="text-lg font-semibold text-white mb-2">Connect With Me</h6>
          <div className="flex items-center gap-4">
            {socialLinks.map((s) => (<Link key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}><motion.div whileHover={{ scale: 1.2, rotate: 5 }} whileTap={{ scale: 0.9 }} transition={{ duration: 0.2 }}><s.icon className="text-gray-400 hover:text-white text-2xl sm:text-3xl transition-colors duration-300" /></motion.div></Link>))}
          </div>
        </nav>
      </footer>
      <div className="w-[90%] mx-auto h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />
      <footer className="footer footer-center py-6 sm:py-8 px-8 sm:px-10 lg:px-12">
        <aside><p className="text-gray-400 text-sm sm:text-base">© {new Date().getFullYear()} - All rights reserved by <span className="font-semibold text-gray-300">Abdulla Al Muhit</span></p></aside>
      </footer>
    </section>
  );
}
