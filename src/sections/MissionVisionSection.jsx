import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Target, Rocket, Award, ShieldCheck, CheckCircle2, Sparkles, BookOpen, Heart } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { fadeIn, staggerContainer } from '../utils/motionVariants';

const MissionVisionSection = ({ headingLevel = "h2" }) => {
  return (
    <section className="py-10 md:py-16 bg-bsa-bg-neutral relative overflow-hidden">
      {/* Background Decorative Blur Elements */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-bsa-secondary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-80 h-80 bg-bsa-accent/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 sm:space-y-12">
        
        {/* Section Heading */}
        <SectionHeading
          eyebrow="OUR GUIDING PURPOSE"
          title="Mission & Vision of"
          highlight="MPC International Public School"
          highlightColor="primary"
          subtitle="Empowering young minds with conceptual clarity, scientific curiosity, and moral integrity."
          as={headingLevel}
        />

        {/* 2-Column Vision & Mission Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          
          {/* Card 1: OUR VISION (Primary Theme Background) */}
          <motion.div
            variants={fadeIn('right', 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-bsa-primary text-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-bsa-card border-2 border-bsa-accent/40 relative overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:shadow-2xl"
          >
            {/* Top Glowing Orb */}
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-bsa-accent/15 blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />
            
            <div className="space-y-6 relative z-10">
              {/* Header Icon Badge */}
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-bsa-accent text-bsa-primary flex items-center justify-center font-black shadow-md shrink-0">
                    <Target className="w-6 h-6 text-bsa-primary" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold text-bsa-accent uppercase tracking-widest block">
                      OUR FUTURE HORIZON
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
                      Our Vision
                    </h3>
                  </div>
                </div>
                <span className="w-8 h-8 rounded-full bg-white/10 text-bsa-accent flex items-center justify-center font-bold text-xs">
                  01
                </span>
              </div>

              {/* Vision Text */}
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed font-medium font-sans text-justify">
                To emerge as a benchmark institution of holistic learning in Karmaha Dhani and District Maharajganj, where every child develops intellectual curiosity, scientific analytical skills, and unshakeable moral character to lead with ethics and confidence.
              </p>

              {/* Vision Core Pillars List */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-bsa-accent/20 text-bsa-accent flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-bsa-accent" />
                  </div>
                  <span className="text-xs sm:text-sm text-gray-200 font-medium">
                    <strong className="text-white font-bold">Ethical Leadership:</strong> Instilling respect, discipline, and community responsibility.
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-bsa-accent/20 text-bsa-accent flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-bsa-accent" />
                  </div>
                  <span className="text-xs sm:text-sm text-gray-200 font-medium">
                    <strong className="text-white font-bold">Scientific Temper:</strong> Encouraging analytical questioning over rote memorization.
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-bsa-accent/20 text-bsa-accent flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-bsa-accent" />
                  </div>
                  <span className="text-xs sm:text-sm text-gray-200 font-medium">
                    <strong className="text-white font-bold">Equal Opportunity:</strong> Nurturing every student's innate potential regardless of background.
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Footer Badge */}
            <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs text-bsa-accent font-extrabold uppercase tracking-wider relative z-10">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-bsa-accent" /> Inspiring Excellence
              </span>
            </div>
          </motion.div>

          {/* Card 2: OUR MISSION (Clean Light Card with Primary Accents) */}
          <motion.div
            variants={fadeIn('left', 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-white text-bsa-darktext rounded-3xl p-6 sm:p-8 lg:p-10 shadow-bsa-card border-2 border-bsa-primary/15 relative overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:shadow-2xl hover:border-bsa-primary/30"
          >
            {/* Top Glowing Orb */}
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-bsa-primary/5 blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />

            <div className="space-y-6 relative z-10">
              {/* Header Icon Badge */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-bsa-primary text-white flex items-center justify-center font-black shadow-md shrink-0">
                    <Rocket className="w-6 h-6 text-bsa-accent" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold text-bsa-primary uppercase tracking-widest block">
                      OUR DAILY COMMITMENT
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-bsa-primary font-heading tracking-tight">
                      Our Mission
                    </h3>
                  </div>
                </div>
                <span className="w-8 h-8 rounded-full bg-bsa-primary/10 text-bsa-primary flex items-center justify-center font-bold text-xs">
                  02
                </span>
              </div>

              {/* Mission Text */}
              <p className="text-sm sm:text-base text-bsa-darktext/85 leading-relaxed font-medium font-sans text-justify">
                To deliver high-quality English medium education (Pre-Nursery to 8th Class) using NEP-2020 aligned activity-based curriculum, dedicated faculty mentorship, modern digital tools, and active community-building programs.
              </p>

              {/* Mission Core Commitments List */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-bsa-green/15 text-bsa-green flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-bsa-green" />
                  </div>
                  <span className="text-xs sm:text-sm text-bsa-darktext/85 font-medium">
                    <strong className="text-bsa-primary font-bold">Practical Learning:</strong> Hands-on STEM science experiments and smart classes.
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-bsa-green/15 text-bsa-green flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-bsa-green" />
                  </div>
                  <span className="text-xs sm:text-sm text-bsa-darktext/85 font-medium">
                    <strong className="text-bsa-primary font-bold">Individual Attention:</strong> Small batch sizes allowing dedicated guidance for every student.
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-bsa-green/15 text-bsa-green flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-bsa-green" />
                  </div>
                  <span className="text-xs sm:text-sm text-bsa-darktext/85 font-medium">
                    <strong className="text-bsa-primary font-bold">Safe Environment:</strong> Secure transport, disciplined atmosphere, and moral wellbeing.
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Footer Badge */}
            <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between text-xs text-bsa-primary font-extrabold uppercase tracking-wider relative z-10">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-bsa-green" /> Character & Curiosity
              </span>
              <span className="text-gray-400 text-[11px] font-medium">NEP-2020 Curriculum</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default MissionVisionSection;
