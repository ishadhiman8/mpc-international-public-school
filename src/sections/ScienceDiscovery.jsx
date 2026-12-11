import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Compass, Lightbulb, GraduationCap, Award, HeartHandshake, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fadeIn, staggerContainer } from '../utils/motionVariants';

const coreValues = [
  {
    icon: BookOpen,
    title: 'Academic Rigor',
    desc: 'Structured curriculum built for strong foundations in Mathematics, Science, and Languages.',
    color: 'text-bsa-accent',
    bg: 'bg-bsa-accent/20'
  },
  {
    icon: Lightbulb,
    title: 'Curiosity & STEM',
    desc: 'Encouraging young learners to ask "Why" and "How" through hands-on activity modules.',
    color: 'text-bsa-secondary',
    bg: 'bg-bsa-secondary/20'
  },
  {
    icon: Compass,
    title: 'Critical Thinking',
    desc: 'Developing logical deduction, independent thought, and real-world problem solving.',
    color: 'text-bsa-accent',
    bg: 'bg-bsa-accent/20'
  },
  {
    icon: GraduationCap,
    title: 'Holistic Education',
    desc: 'Balanced growth nurturing mind and body through academics, sports, and creative arts.',
    color: 'text-bsa-secondary',
    bg: 'bg-bsa-secondary/20'
  },
  {
    icon: Award,
    title: 'Aiming High',
    desc: 'Striving for excellence in every endeavor, building confidence for higher academic success.',
    color: 'text-bsa-accent',
    bg: 'bg-bsa-accent/20'
  },
  {
    icon: HeartHandshake,
    title: 'Ethics & Values',
    desc: 'Living our motto "Education With Ethics" through integrity, respect, and empathy.',
    color: 'text-bsa-secondary',
    bg: 'bg-bsa-secondary/20'
  }
];

const ScienceDiscovery = ({ headingLevel = "h2" }) => {
  const HeaderTag = headingLevel;

  return (
    <section className="py-14 md:py-16 bg-bsa-primary text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-bsa-secondary/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-bsa-accent/10 blur-3xl pointer-events-none" />

      <div className=" px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          variants={fadeIn('up', 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-8 sm:mb-10 space-y-3"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-extrabold text-bsa-accent uppercase tracking-widest w-fit mx-auto shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-bsa-accent opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-bsa-accent" />
            </span>
            <span>OUR CORE PHILOSOPHY</span>
          </div>

          <HeaderTag className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight font-heading">
            Learning Through <span className="text-bsa-secondary">Curiosity</span> & <span className="text-bsa-accent">Ethics</span>
          </HeaderTag>

          <p className="text-sm sm:text-base text-gray-200 font-medium leading-relaxed max-w-2xl mx-auto font-sans">
            True education goes beyond textbooks. At MPC International Public School, we empower students to observe, question, and apply knowledge responsibly.
          </p>
        </motion.div>

        {/* Pillars Grid - Optimized for 2-column mobile */}
        <motion.div
          variants={staggerContainer(0.1, 0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 md:gap-8"
        >
          {coreValues.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                variants={fadeIn('up', idx * 0.1)}
                className="p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/5 border border-white/10 hover:border-bsa-accent/60 hover:bg-white/10 transition-all duration-300 relative group overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl ${pillar.bg} ${pillar.color} group-hover:bg-bsa-accent group-hover:text-bsa-primary flex items-center justify-center mb-3 sm:mb-6 transition-all duration-300 border border-white/10 shrink-0`}>
                    <Icon className="w-5 h-5 sm:w-7 sm:h-7" strokeWidth={1.75} />
                  </div>

                  <h3 className="text-sm sm:text-xl font-extrabold text-white mb-1.5 sm:mb-3 font-heading leading-snug">
                    {pillar.title}
                  </h3>

                  <p className="text-[11px] sm:text-sm text-gray-300 font-medium leading-relaxed font-sans">
                    {pillar.desc}
                  </p>
                </div>

                <div className="pt-3 sm:pt-4 mt-3 sm:mt-4 border-t border-white/10 flex items-center justify-between text-[10px] sm:text-xs font-extrabold text-bsa-accent uppercase tracking-wider group-hover:text-white transition-colors">
                  <span>Explore Value</span>
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Banner Note */}
        <motion.div
          variants={fadeIn('up', 0.3)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 p-6 sm:p-6 rounded-3xl bg-white/10 border border-white/20 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg sm:text-2xl font-extrabold text-bsa-accent font-heading flex items-center justify-center sm:justify-start gap-2">
              <Sparkles className="w-5 h-5 text-bsa-accent shrink-0" />
              <span>Experience Our Academic Environment</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-200 font-medium font-sans">
              Book a personal campus tour in Karmaha Dhani, District Maharajganj to see our activity-based learning facilities firsthand.
            </p>
          </div>
          <Link to="/contact" className="shrink-0 w-full sm:w-auto">
            <button className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-bsa-accent hover:bg-bsa-accent/90 text-bsa-primary font-extrabold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-bsa-card">
              <span>Book School Visit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default ScienceDiscovery;
