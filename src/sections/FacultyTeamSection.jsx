import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { teamMembers } from '../data/team';
import { staggerContainer } from '../utils/motionVariants';

const FacultyTeamSection = ({ isPage = false }) => {
  return (
    <section className={`py-16 md:py-24 relative overflow-hidden ${isPage ? 'bg-bsa-warmwhite' : 'bg-bsa-softgray'}`}>
      {/* Background Orbital Glows */}
      <div className="absolute top-10 right-0 w-72 h-72 bg-bsa-yellow/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-bsa-green/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <SectionHeading
          eyebrow="EXPERT EDUCATORS & LEADERSHIP"
          title="Meet Our Dedicated"
          highlight="Faculty & Team"
          highlightColor="yellow"
          subtitle="Experienced and passionate educators shaping future leaders at MPC International Public School. Our qualified teaching staff is dedicated to conceptual learning, student welfare, and academic excellence. Together, we nurture curiosity, creativity, and strong ethical values in every child."
          as="h2"
        />

        {/* Team Grid - Full Photo + Name Only */}
        <motion.div
          variants={staggerContainer(0.1, 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="md:max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-5 md:gap-6"
        >
          {teamMembers.map((member) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl overflow-hidden shadow-bsa-card hover:shadow-2xl border border-bsa-navy/10 hover:border-bsa-yellow transition-all duration-300 flex flex-col group"
            >
              {/* Image Container */}
              <div className="relative w-full h-[220px] sm:h-[260px] md:h-[280px] bg-bsa-navy/5 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Faculty Name Only */}
              <div className="p-3.5 bg-white text-center border-t border-gray-100 flex-1 flex items-center justify-center">
                <h3 className="text-sm sm:text-base md:text-lg font-extrabold text-bsa-navy group-hover:text-bsa-green transition-colors leading-snug font-heading">
                  {member.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default FacultyTeamSection;
