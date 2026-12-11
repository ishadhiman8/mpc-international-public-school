import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Target, Heart, Sparkles, BookOpen, Award, CheckCircle2, ArrowRight, Atom, Compass } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { fadeIn, staggerContainer } from '../utils/motionVariants';
import { schoolInfo } from '../data/navigation';

import image2 from "../assets/gallery/new-images/building-img.jpg";
import image1 from "../assets/gallery/new-images/62.webp";

const AboutPageAboutSection = () => {
  return (
    <section className="py-10 md:py-16 bg-bsa-bg-neutral relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-bsa-accent/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-bsa-green/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-16">
        
        {/* Header Heading */}
        <SectionHeading
          eyebrow="OUR FOUNDATIONAL STORY & ETHOS"
          title="Shaping Future Innovators with"
          highlight="Ethics & Excellence"
          highlightColor="yellow"
          subtitle="MPC International Public School has grown into the premier institution in Karmaha Dhani, District Maharajganj, dedicated to activity-based STEM learning, moral character, and overall child development."
          as="h2"
        />

        {/* MAIN 2-COLUMN COMPOSITION: TEXT LEFT, IMAGE RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* LEFT: STORY & PHILOSOPHY TEXT */}
          <motion.div
            variants={staggerContainer(0.2, 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-1">
            

              <h3 className="text-2xl sm:text-3xl md:text-3xl font-extrabold text-bsa-primary leading-tight font-heading">
                Empowering Children Through Science, Discipline & Ethics
              </h3>

              <p className="text-sm sm:text-base text-bsa-darktext/85 leading-relaxed font-medium text-justify font-sans">
                At <strong>MPC International Public School</strong>, we believe education is much more than memorizing formulas. It is about nurturing deep curiosity, scientific analytical skills, and unshakeable moral integrity.
              </p>

              <p className="text-sm sm:text-base text-bsa-darktext/85 leading-relaxed font-medium text-justify font-sans">
                Serving Karmaha Dhani and the surrounding Maharajganj region, our campus combines hands-on science activities, computer literacy, sports, and community ethics to shape well-rounded future citizens.
              </p>
            </div>

            {/* 4 Feature Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-2 pt-2">
              
              <div className="p-4 rounded-2xl bg-bsa-primary border border-white/10 shadow-sm hover:border-bsa-accent transition-all space-y-2">
                <div className="flex items-center gap-2.5 text-bsa-accent font-extrabold text-sm">
                  <div className="w-8 h-8 rounded-lg bg-white/15 text-bsa-accent flex items-center justify-center shrink-0">
                    <Target className="w-4 h-4 text-bsa-accent" />
                  </div>
                  <span>Academic Vision</span>
                </div>
                <p className="text-xs text-white/90 leading-relaxed font-medium">
                  Activity-based STEM learning that encourages students to experiment, ask questions, and discover principles.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-bsa-primary border border-white/10 shadow-sm hover:border-bsa-accent transition-all space-y-2">
                <div className="flex items-center gap-2.5 text-bsa-accent font-extrabold text-sm">
                  <div className="w-8 h-8 rounded-lg bg-white/15 text-bsa-accent flex items-center justify-center shrink-0">
                    <Heart className="w-4 h-4 text-bsa-accent" />
                  </div>
                  <span>Ethical Values</span>
                </div>
                <p className="text-xs text-white/90 leading-relaxed font-medium">
                  Daily moral assemblies, environmental care, and respect forming strong character foundations.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-bsa-primary border border-white/10 shadow-sm hover:border-bsa-accent transition-all space-y-2">
                <div className="flex items-center gap-2.5 text-bsa-accent font-extrabold text-sm">
                  <div className="w-8 h-8 rounded-lg bg-white/15 text-bsa-accent flex items-center justify-center shrink-0">
                    <Compass className="w-4 h-4 text-bsa-accent" />
                  </div>
                  <span>NEP-2020 Aligned</span>
                </div>
                <p className="text-xs text-white/90 leading-relaxed font-medium">
                  Modern experiential curriculum fostering critical thinking over mechanical rote memorization.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-bsa-primary border border-white/10 shadow-sm hover:border-bsa-accent transition-all space-y-2">
                <div className="flex items-center gap-2.5 text-bsa-accent font-extrabold text-sm">
                  <div className="w-8 h-8 rounded-lg bg-white/15 text-bsa-accent flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4 text-bsa-accent" />
                  </div>
                  <span>Safe Campus</span>
                </div>
                <p className="text-xs text-white/90 leading-relaxed font-medium">
                  Disciplined, supportive atmosphere with safe school transportation across Karmaha Dhani and Maharajganj.
                </p>
              </div>

            </div>

            {/* Action Buttons in Single Row for All Screens */}
            <div className="flex flex-row items-center gap-2 sm:gap-4 pt-2 overflow-x-auto">
              <Link to="/admissions" className="shrink-0">
                <Button variant="primary" size="sm" icon={ArrowRight} className="text-xs sm:text-sm px-3 sm:px-4 py-2 whitespace-nowrap">
                  Enroll Your Child
                </Button>
              </Link>
              <Link to="/facilities" className="shrink-0">
                <Button variant="outline" size="sm" className="text-xs sm:text-sm px-3 sm:px-4 py-2 whitespace-nowrap">
                  Campus Facilities
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* RIGHT: PHOTO COLLAGE WITH BADGES */}
          <motion.div
            variants={fadeIn('left', 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Decorative Glow Cards */}
              <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl bg-bsa-accent/20 transform -rotate-2 border-2 border-bsa-accent/40 pointer-events-none"></div>
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-3xl bg-bsa-green/15 transform rotate-2 border-2 border-bsa-green/30 pointer-events-none"></div>

              {/* Main Primary Image */}
              <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-bsa-card bg-bsa-primary">
                <img
                  src={image1}
                  alt="MPC International Public School Campus Building in Karmaha Dhani, District Maharajganj"
                  className="w-full h-[420px] sm:h-[460px] object-cover"
                />
              </div>

              {/* Secondary Overlapping Card */}
              <div className="absolute -bottom-20 -left-6 w-2/5 rounded-2xl overflow-hidden border-4 border-white shadow-2xl hidden sm:block">
                <img
                  src={image2}
                  alt="Students learning at MPC International Public School"
                  className="w-full h-36 object-cover"
                />
              </div>

              {/* Floating Shield Badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 bg-bsa-primary text-white p-4 rounded-2xl shadow-xl border-2 border-bsa-accent flex items-center gap-3 hidden sm:flex z-20"
              >
                <div className="w-10 h-10 rounded-xl bg-bsa-accent flex items-center justify-center text-bsa-primary font-black shrink-0">
                  <ShieldCheck className="w-6 h-6 text-bsa-primary" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-gray-300 uppercase tracking-wider">School Motto</div>
                  <div className="text-sm font-extrabold text-bsa-accent">{schoolInfo.tagline}</div>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default AboutPageAboutSection;
