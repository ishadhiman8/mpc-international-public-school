import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  ArrowRight,
  BookOpen,
  Sparkles,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Award,
  Users,
  CheckCircle2
} from "lucide-react";

import { fadeIn, staggerContainer } from "../utils/motionVariants";

import img1 from "../assets/gallery/webp/hero-section/1.webp";
import img2 from "../assets/gallery/webp/hero-section/2.webp";
import img3 from "../assets/gallery/webp/hero-section/3.webp";
import img4 from "../assets/gallery/webp/hero-section/4.webp";
import img5 from "../assets/gallery/webp/hero-section/5.webp";

const heroImages = [
  { src: img1, caption: "Modern Science & Computer Labs", subtitle: "Practical, Hands-on Learning" },
  { src: img2, caption: "Inspiring Classrooms & Faculty", subtitle: "Nurturing Young Minds" },
  { src: img3, caption: "Holistic Development & Sports", subtitle: "Building Strong Characters" },
  { src: img4, caption: "Creative & Cultural Activities", subtitle: "Unlocking Student Potential" },
  { src: img5, caption: "Safe & Green Campus Life", subtitle: "A Space to Learn & Grow" },
];

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentImage((prev) => (prev === 0 ? heroImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentImage((prev) => (prev + 1) % heroImages.length);
  };

  return (
    <section className="relative overflow-hidden bg-bsa-bg-neutral py-6 md:py-8  ">
      <div className="absolute inset-0 pointer-events-none opacity-40 bg-dot-pattern" />

      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-bsa-secondary/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-bsa-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-bsa-accent/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={staggerContainer(0.15, 0.08)}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
        >
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left z-20">
            
            <motion.div
              variants={fadeIn("down", 0.1)}
              className="inline-flex items-center gap-2.5 px-4 py-2 bg-white/90 backdrop-blur-md border border-bsa-primary/15 rounded-full shadow-bsa-subtle mb-3"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-bsa-green opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-bsa-green" />
              </span>
              <span className="text-xs font-extrabold tracking-wider text-bsa-primary uppercase">
                MPC International Public School
              </span>
            </motion.div>

            <motion.h1
              variants={fadeIn("up", 0.2)}
              className="font-heading text-4xl sm:text-5xl lg:text-4xl xl:text-5xl font-extrabold text-bsa-darktext tracking-tight leading-[1.1] mb-2"
            >
              Empowering <span className="text-bsa-primary">Young Minds</span>
              With <span className="text-bsa-secondary">Excellence & Ethics</span>
            </motion.h1>

            <motion.p
              variants={fadeIn("up", 0.3)}
              className="text-base sm:text-lg text-bsa-muted leading-relaxed font-normal max-w-xl mb-3 text-center lg:text-left"
            >
              Premier English Medium institution in Karmaha Dhani, District Maharajganj dedicated to fostering scientific curiosity, moral ethics, and academic excellence from Pre-Primary through Class 8th.
            </motion.p>

            <motion.div
              variants={fadeIn("up", 0.4)}
              className="flex flex-row items-center gap-3 w-auto mb-3"
            >
              <Link
                to="/admissions"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 bg-bsa-accent hover:bg-bsa-accent/90 text-bsa-primary font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>Admission</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 bg-white border border-bsa-primary/20 hover:border-bsa-primary text-bsa-primary font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-sm hover:bg-bsa-bg-light transition-all duration-300"
              >
                <span>Explore School</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
            </motion.div>

            <motion.div
              variants={fadeIn("up", 0.5)}
              className="pt-6 border-t border-bsa-primary/10 grid grid-cols-3 gap-4 w-full"
            >
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl sm:text-3xl font-extrabold text-bsa-primary font-heading">10+</span>
                <span className="text-xs text-bsa-muted font-medium">Years of Excellence</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl sm:text-3xl font-extrabold text-bsa-green font-heading">100%</span>
                <span className="text-xs text-bsa-muted font-medium">Ethics & Care</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl sm:text-3xl font-extrabold text-bsa-secondary font-heading">Smart</span>
                <span className="text-xs text-bsa-muted font-medium">Interactive Classrooms</span>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-6 relative">
            <motion.div
              variants={fadeIn("left", 0.3)}
              className="relative mx-auto max-w-lg lg:max-w-none"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-bsa-primary via-bsa-secondary to-bsa-accent opacity-20 blur-xl" />

              <div className="relative rounded-3xl overflow-hidden bg-white border-4 border-white shadow-2xl aspect-[4/3] sm:aspect-[16/11]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImage}
                    src={heroImages[currentImage].src}
                    alt={heroImages[currentImage].caption}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-10 -left-6 sm:-left-8 bg-white p-2 rounded-2xl shadow-bsa-elevated border border-bsa-primary/10 hidden sm:flex items-center gap-3 z-30"
              >
                <div className="w-12 h-12 rounded-xl bg-bsa-green/15 text-bsa-green flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold uppercase text-bsa-primary tracking-wider hidden md:block">Government Recognized</h4>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="absolute -top-6 -right-4 bg-white p-2 rounded-2xl shadow-bsa-elevated border border-bsa-primary/10 hidden sm:flex items-center gap-3 z-30"
              >
                <div className="w-10 h-10 rounded-xl bg-bsa-accent/30 text-bsa-primary flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-bsa-darktext">Admissions Open</h4>
                  <p className="text-[11px] text-bsa-green font-bold">Class Pre-P to 8th</p>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
