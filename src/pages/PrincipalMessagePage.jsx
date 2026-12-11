import React from 'react';
import { motion } from 'framer-motion';
import { Quote, GraduationCap, ShieldCheck, Award, Heart, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { schoolInfo } from '../data/navigation';
import { fadeIn, staggerContainer } from '../utils/motionVariants';
import principal from '../assets/principal.jpeg';
import PageHeader from '../components/PageHeader';

const PrincipalMessagePage = () => {
  return (
    <PageTransition>
      <SEO
        title="Principal's Message | Best School in Karmaha Dhani, District Maharajganj | MPC International Public School"
        description="Read the message from Principal Mrs. Sabari Praveen on why MPC International Public School stands as the best school in Karmaha Dhani, District Maharajganj for ethics and academic excellence."
        keywords="best school in karmaha dhani principal, principal message sabari praveen, best school in maharajganj leadership, MPC International Public School maharajganj"
      />
      
      <PageHeader
        eyebrow="ACADEMIC LEADERSHIP"
        title="Principal's Message"
        subtitle={`A message from ${schoolInfo.principal.name} (${schoolInfo.principal.qualification}), Principal of MPC International Public School.`}
      />

      {/* Main Content Section */}
      <section className="py-10 md:py-16 bg-bsa-bg-neutral relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* LEFT: PRINCIPAL PROFILE CARD */}
            <motion.div
              variants={fadeIn('right', 0.2)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="lg:col-span-5 relative"
            >
              <div className="bg-bsa-primary text-white rounded-3xl p-6 sm:p-8 shadow-bsa-card border-2 border-bsa-accent/40 space-y-6 relative overflow-hidden lg:sticky lg:top-28">
                
                {/* Principal Photo Frame */}
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border-2 border-bsa-accent/60 shadow-xl bg-bsa-primary relative group">
                    <img
                      src={principal}
                      alt="Mrs. Sabari Praveen - Principal of MPC International Public School"
                      className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white font-heading">{schoolInfo.principal.name}</h3>
                    <p className="text-xs font-extrabold text-bsa-accent uppercase tracking-wider">{schoolInfo.principal.role}</p>
                    <p className="text-xs text-gray-300 font-medium font-sans">{schoolInfo.principal.qualification}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/15 space-y-1.5 text-xs text-gray-200 font-medium font-sans">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-bsa-accent shrink-0" />
                    <span>M.A., B.Ed. Educational Qualification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-bsa-green shrink-0" />
                    <span>5 Yrs Administrative & 7 Yrs Teaching Experience</span>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* RIGHT: DETAILED MESSAGE CONTENT */}
            <motion.div
              variants={staggerContainer(0.15, 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="lg:col-span-7 space-y-6 sm:space-y-3"
            >
              
              <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-bsa-card border border-bsa-primary/10 space-y-1">
                
                <div className="flex items-center gap-3 text-bsa-primary border-b border-gray-100 pb-4">
                  <div className="w-12 h-12 rounded-2xl bg-bsa-accent/20 text-bsa-primary flex items-center justify-center shrink-0">
                    <Quote className="w-6 h-6 text-bsa-primary" />
                  </div>
                  <div>
                    <span className="text-xs font-extrabold text-bsa-green uppercase tracking-widest block">Welcome Address</span>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-bsa-primary font-heading tracking-tight">
                      Nurturing Character & Intellectual Confidence
                    </h2>
                  </div>
                </div>

                <div className="space-y-1 text-sm sm:text-base text-bsa-darktext/85 leading-relaxed font-medium font-sans">
                  <p className="font-bold text-bsa-primary text-base sm:text-lg">
                    Dear Parents, Students, and Esteemed Visitors,
                  </p>
                  <p className="text-justify">
                    It is my privilege to welcome you to <strong>MPC International Public School</strong>. As Principal, my goal is to create an educational atmosphere where children wake up excited to learn, explore, and grow into responsible, ethical individuals.
                  </p>
                  
                  <h3 className="text-lg font-extrabold text-bsa-primary pt-2 font-heading">
                    Educational Vision & School Mission
                  </h3>
                  <p className="text-justify">
                    We believe that true education goes beyond memorizing formulas. It is about understanding the fundamental scientific principles that govern our world, learning how to think critically, and acting with moral integrity.
                  </p>
                  
                  <h3 className="text-lg font-extrabold text-bsa-primary pt-2 font-heading">
                    Building Future Innovators
                  </h3>
                  <p className="text-justify">
                    Our dedicated faculty focuses on individual student care. From Play Group to Class 8th, every child is encouraged to participate in practical experiments, sports, public speaking, and community ethics programs such as our <em>Nasha Mukt Vidhyalaya</em> drive.
                  </p>
                </div>

                {/* Key Commitments Box */}
                <div className="p-3 sm:p-4 rounded-2xl bg-bsa-bg-neutral border-l-4 border-bsa-accent space-y-1">
                  <h4 className="text-base font-extrabold text-bsa-primary font-heading">Our Academic Commitments:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs sm:text-sm font-bold text-bsa-darktext">
                    <div className="flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                      <span>Activity-based science learning</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                      <span>Strict discipline & safe environment</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                      <span>NEP-2020 aligned curriculum</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                      <span>Value education & ethical assemblies</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <h4 className="text-base sm:text-lg font-black text-bsa-primary font-heading">{schoolInfo.principal.name}</h4>
                    <p className="text-xs text-bsa-green font-extrabold">Principal • MPC International Public School</p>
                    <p className="text-[11px] text-gray-500 font-medium">Karmaha Dhani, District Maharajganj</p>
                  </div>
                </div>

              </div>

            </motion.div>

          </div>

        </div>
      </section>
    </PageTransition>
  );
};

export default PrincipalMessagePage;
