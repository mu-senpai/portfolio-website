"use client";

import { useEffect } from "react";
import { AnimatePresence, useScroll } from "framer-motion";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setIsScrolled } from "@/store/slices/navigationSlice";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollToTopButton from "@/components/layout/ScrollToTopButton";
import Preloader from "@/components/layout/Preloader";
import Hero from "@/components/sections/Hero";
import AboutMe from "@/components/sections/AboutMe";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";
import { useState } from "react";

/**
 * Client-side home page that composes all portfolio sections.
 * Manages the preloader state and scroll tracking via Redux.
 */
export default function HomePage() {
  const dispatch = useAppDispatch();
  const isScrolled = useAppSelector((state) => state.navigation.isScrolled);
  const { scrollY } = useScroll();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  useEffect(() => {
    if (loading) {
      window.scrollTo(0, 0);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setTimeout(() => window.scrollTo(0, 0), 100);
    }
  }, [loading]);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (y) => {
      dispatch(setIsScrolled(y > 50));
    });
    return () => unsubscribe();
  }, [scrollY, dispatch]);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <Preloader key="preloader" onLoadComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      <div className="w-full min-[1920px]:max-w-[120rem] mx-auto bg-gray-900">
        <Navbar isScrolled={isScrolled} />
        <div className="w-full pt-20">
          <Hero />
          <section id="AboutMe"><AboutMe /></section>
          <section id="Education"><Education /></section>
          <section id="Experience"><Experience /></section>
          <section id="Skills"><Skills /></section>
          <section id="Projects"><ProjectsSection /></section>
          <section id="Contact"><ContactSection /></section>
        </div>
        <Footer />
        <ScrollToTopButton />
      </div>
    </>
  );
}
