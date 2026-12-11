import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, Atom, GraduationCap, ShieldCheck, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { fadeIn, staggerContainer } from '../utils/motionVariants';

const pillars = [
  {
    id: '01',
    badge: 'Pillar 01',
    title: 'Foundational Ethics & Character',
    desc: 'Providing strong moral grounding, daily value assemblies, and ethics-focused education for young minds in Karmaha Dhani, District Maharajganj.',
    icon: Calendar,
    color: 'bg-bsa-accent text-bsa-primary'
  },
  {
    id: '02',
    badge: 'Pillar 02',
    title: 'Practical Science & Computer Labs',
    desc: 'Equipped with modern practical science apparatus, visual teaching aids, and computer literacy lab fostering analytical curiosity.',
    icon: Atom,
    color: 'bg-bsa-primary text-white'
  },
  {
    id: '03',
    badge: 'Pillar 03',
    title: 'NEP-2020 Experiential Curriculum',
    desc: 'Government recognized English medium curriculum aligned with NEP-2020 experiential learning standards from Pre-Nursery to 8th grade.',
    icon: GraduationCap,
    color: 'bg-bsa-green text-white'
  },
  {
    id: '04',
    badge: 'Pillar 04',
    title: 'Community & Ethical Outreach',
    desc: 'Student-led community awareness initiatives, environmental preservation drives, and Nasha Mukt campaigns in District Maharajganj.',
    icon: ShieldCheck,
    color: 'bg-bsa-accent text-bsa-primary'
  },
  {
    id: '05',
    badge: 'Pillar 05',
    title: 'Holistic Student Excellence',
    desc: 'Nurturing high-performing students, athletic achievements, and confident communicators ready for future board preparation.',
    icon: Award,
    color: 'bg-bsa-primary text-white'
  }
];

const SchoolJourney = () => {
  return (
    <section className="py-10 md:py-16 bg-white relative overflow-hidden">
      <div className="px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          eyebrow="INSTITUTIONAL STRENGTHS"
          title="Pillars of Educational"
          highlight="Excellence"
          highlightColor="primary"
          subtitle="Explore the core values and institutional commitments that empower every student at MPC International Public School."
          as="h2"
        />

        <motion.div
          variants={staggerContainer(0.15, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative mt-8 sm:mt-14 max-w-4xl m-auto"
        >
          {/* Vertical Timeline Line */}
          <div className="absolute left-4 sm:left-6 lg:left-1/2 top-4 bottom-4 w-1 bg-bsa-primary/20 -translate-x-1/2 rounded-full z-0"></div>

          <div className="space-y-8 lg:space-y-5">
            {pillars.map((item, index) => {
              const IconComponent = item.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  variants={fadeIn(isEven ? 'right' : 'left', 0.2)}
                  className={`relative flex flex-col lg:flex-row items-start lg:items-center ${
                    isEven ? 'lg:flex-row-reverse' : ''
                  } pl-10 sm:pl-14 lg:pl-0 gap-4 lg:gap-12`}
                >
                  {/* Node Badge */}
                  <div className="absolute left-4 sm:left-6 lg:left-1/2 -translate-x-1/2 top-6 lg:top-1/2 lg:-translate-y-1/2 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-bsa-primary text-bsa-accent border-2 sm:border-4 border-white shadow-lg flex items-center justify-center font-bold text-xs shrink-0 z-10">
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 fill-bsa-accent text-bsa-accent" />
                  </div>

                  {/* Content Card */}
                  <div className="w-full lg:w-1/2">
                    <div className="bg-bsa-bg-neutral p-5 sm:p-7 rounded-3xl border border-bsa-primary/10 shadow-bsa-card hover:border-bsa-accent transition-all space-y-2.5 relative group">
                      <div className="flex items-center justify-between">
                        <span className="text-sm sm:text-base font-extrabold text-bsa-primary font-heading tracking-wider uppercase bg-bsa-primary/10 px-3 py-1 rounded-full">
                          {item.badge}
                        </span>
                        <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${item.color} flex items-center justify-center shadow-sm font-extrabold shrink-0`}>
                          <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                      </div>
                      <h3 className="text-base sm:text-lg lg:text-xl font-extrabold text-bsa-primary font-heading pt-1">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-bsa-darktext/85 leading-relaxed font-medium font-sans">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* Spacer for 50% split on Desktop */}
                  <div className="hidden lg:block w-full lg:w-1/2"></div>
                </motion.div>
              );
            })}
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default SchoolJourney;
