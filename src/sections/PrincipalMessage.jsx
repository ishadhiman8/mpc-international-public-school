import React from 'react';
import { motion } from 'framer-motion';
import { Quote, GraduationCap, Award, ShieldCheck } from 'lucide-react';
import { fadeIn } from '../utils/motionVariants';
import { schoolInfo } from '../data/navigation';

const PrincipalMessage = () => {
  return (
    <section className="py-16 md:py-24 bg-bsa-navy text-white relative overflow-hidden">
      {/* Background Orbital Orbs */}
      <div className="absolute -top-10 -left-10 w-96 h-96 orbital-ring-yellow opacity-15 pointer-events-none"></div>
      <div className="absolute -bottom-10 -right-10 w-96 h-96 orbital-ring opacity-15 pointer-events-none"></div>

      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: LEADERSHIP PROFILE BADGE */}
          <motion.div
            variants={fadeIn('right', 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              
              <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl bg-bsa-yellow/20 transform -rotate-3 border border-bsa-yellow/30"></div>
              
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 bg-bsa-navy-dark p-6 space-y-6">
                
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-bsa-yellow to-bsa-green p-1 shadow-md shrink-0">
                    <div className="w-full h-full rounded-full bg-bsa-navy flex items-center justify-center text-white text-2xl font-black">
                      VK
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-white font-heading">{schoolInfo.manager.name}</h3>
                    <p className="text-xs font-bold text-bsa-yellow uppercase">{schoolInfo.manager.role}</p>
                    <p className="text-[11px] text-gray-300 font-medium leading-tight mt-1">{schoolInfo.manager.qualification}</p>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-bsa-green to-bsa-yellow p-1 shadow-md shrink-0">
                      <div className="w-full h-full rounded-full bg-bsa-navy flex items-center justify-center text-white text-xl font-black">
                        AS
                      </div>
                    </div>
                    <div>
                      <h4 className="text-base font-extrabold text-white font-heading">{schoolInfo.principal.name}</h4>
                      <p className="text-xs font-bold text-bsa-accent uppercase">{schoolInfo.principal.role}</p>
                      <p className="text-[11px] text-gray-300 font-medium">{schoolInfo.principal.qualification}</p>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/10 text-center border border-white/10 text-xs font-bold text-bsa-yellow uppercase tracking-widest flex items-center justify-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-bsa-accent" />
                  <span>{schoolInfo.tagline}</span>
                </div>

              </div>
            </div>
          </motion.div>

          {/* RIGHT: MESSAGE FROM MANAGEMENT */}
          <motion.div
            variants={fadeIn('left', 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-bsa-yellow uppercase">
              <Quote className="w-4 h-4 text-bsa-yellow" />
              <span>LEADERSHIP VISION & MESSAGE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight font-heading">
              "Education is not just acquiring degrees, but building character, intellect, and ethical responsibility."
            </h2>

            <div className="space-y-4 text-gray-200 text-base leading-relaxed font-normal">
              <p>
                Welcome to <strong>MPC International Public School</strong>. Since our establishment in Karmaha Dhani, District Maharajganj, our commitment has been unwavering: to provide a vibrant, safe, and activity-driven educational environment where curiosity is celebrated.
              </p>
              <p>
                We believe that early exposure to practical science experiments, interactive digital tools, and ethical values equips children with problem-solving resilience. Our goal is to cultivate balanced individuals who excel academically and contribute positively to society.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-base font-extrabold text-white">{schoolInfo.manager.name} & {schoolInfo.principal.name}</div>
                <div className="text-xs text-bsa-yellow">Management Team • MPC International Public School</div>
              </div>

              <div className="px-4 py-2 rounded-xl bg-bsa-yellow text-bsa-navy font-black text-xs uppercase tracking-wider">
                Karmaha Dhani, District Maharajganj
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default PrincipalMessage;
