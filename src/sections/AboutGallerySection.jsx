import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { staggerContainer, fadeIn } from '../utils/motionVariants';

import principalImg from '../assets/team/principal.png';
import managerImg from '../assets/team/manager.png';
import sanyogitaImg from '../assets/team/Sanyogita.png';
import anjanImg from '../assets/team/Anjan.png';

const keyMembers = [
  {
    id: 'manager',
    name: 'Dr. Vinesh Kumar',
    role: 'Manager',
    image: managerImg,
    badgeColor: 'bg-bsa-yellow text-bsa-navy'
  },
  {
    id: 'principal',
    name: 'Mrs. Sabari Praveen',
    role: 'Principal',
    image: principalImg,
    badgeColor: 'bg-bsa-green text-white'
  },
  {
    id: 'sanyogita',
    name: 'Mrs. Sanyogita',
    role: 'Primary Faculty',
    image: sanyogitaImg,
    badgeColor: 'bg-bsa-navy text-white'
  },
  {
    id: 'anjan',
    name: 'Mrs. Anjan',
    role: 'Senior Faculty',
    image: anjanImg,
    badgeColor: 'bg-bsa-yellow text-bsa-navy'
  }
];

const AboutGallerySection = () => {
  return (
    <section className="py-16 md:py-24 bg-bsa-softgray relative overflow-hidden">
      {/* Background Decorative Ambient Orbs */}
      <div className="absolute top-1/4 -left-12 w-80 h-80 bg-bsa-yellow/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-12 w-80 h-80 bg-bsa-green/10 rounded-full blur-3xl pointer-events-none" />

      <div className=" mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Heading */}
        <SectionHeading
          eyebrow="LEADERSHIP & KEY EDUCATORS"
          title="Core Team &"
          highlight="Faculty"
          highlightColor="yellow"
          subtitle="Meet the key pillars of MPC International Public School dedicated to institutional excellence, student welfare, and ethical education in Karmaha Dhani, District Maharajganj."
          as="h2"
        />

        {/* 4 Cards Grid */}
        <motion.div
          variants={staggerContainer(0.15, 0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto"
        >
          {keyMembers.map((member) => (
            <motion.div
              key={member.id}
              variants={fadeIn('up', 0.2)}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl overflow-hidden shadow-bsa-card hover:shadow-2xl border border-bsa-navy/10 hover:border-bsa-yellow transition-all duration-300 flex flex-col group"
            >
              {/* Image Container */}
              <div className="relative w-full h-[240px] sm:h-[280px] md:h-[320px] bg-bsa-navy/5 overflow-hidden">
                <img
                  src={member.image}
                  alt={`${member.name} - ${member.role}`}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Role Badge Overlay */}
                <div className="absolute top-3 left-3 z-10">
                  <span className={`px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider shadow-md ${member.badgeColor}`}>
                    {member.role}
                  </span>
                </div>
              </div>

              {/* Name Block */}
              <div className="p-4 bg-white text-center border-t border-gray-100 flex-1 flex flex-col items-center justify-center">
                <h3 className="text-base sm:text-lg font-black text-bsa-navy group-hover:text-bsa-green transition-colors leading-snug font-heading">
                  {member.name}
                </h3>
                <p className="text-xs text-bsa-muted font-semibold mt-0.5">
                  MPC International Public School
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default AboutGallerySection;
