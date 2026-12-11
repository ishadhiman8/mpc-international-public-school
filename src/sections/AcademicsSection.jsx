import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, CheckCircle2, GraduationCap } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { fadeIn, staggerContainer } from '../utils/motionVariants';
import { academicLevels } from '../data/academics';

const AcademicsSection = ({ headingLevel = "h2" }) => {
  return (
    <section className="py-10 md:py-16 bg-bsa-bg-neutral relative overflow-hidden">
      <div className=" px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <SectionHeading
          eyebrow="ACADEMIC WINGS"
          title="Academic Programs Built for"
          highlight="Excellence"
          highlightColor="yellow"
          subtitle="From foundational play-based discovery in Pre-Primary to analytical STEM learning and character development in Middle School."
          as={headingLevel}
        />

        {/* 3-Card Grid */}
        <motion.div
          variants={staggerContainer(0.15, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pt-4"
        >
          {academicLevels.slice(0, 3).map((level, index) => (
            <motion.div
              key={level.id}
              variants={fadeIn('up', index * 0.15)}
              className="bg-white rounded-3xl overflow-hidden border border-gray-150 shadow-bsa-subtle hover:shadow-bsa-card transition-all duration-300 flex flex-col group"
            >
              {/* Image Container */}
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <img
                  src={level.image}
                  alt={`${level.title} at MPC International Public School`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bsa-darktext/60 via-bsa-darktext/10 to-transparent" />
                
                {/* Age & Class Badge */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-xs font-extrabold text-bsa-primary shadow-sm border border-white/50">
                  <GraduationCap className="w-3.5 h-3.5 text-bsa-green" />
                  <span>{level.classes}</span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-bsa-accent block">
                    Age: {level.ageGroup}
                  </span>
                  <h3 className="text-xl font-extrabold font-heading text-white">
                    {level.title}
                  </h3>
                </div>
              </div>

              {/* Content Box */}
              <div className="p-3 sm:p-4 flex flex-col flex-grow justify-between space-y-2">
                <p className="text-xs sm:text-sm text-bsa-muted leading-relaxed font-sans font-medium">
                  {level.description}
                </p>

                {/* Highlights List */}
                <ul className="space-y-2 pt-2 border-t border-gray-100">
                  {level.highlights.slice(0, 3).map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-bsa-darktext/85 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-bsa-green shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-gray-100 mt-auto">
                  <Link 
                    to="/course-details" 
                    className="inline-flex items-center justify-between w-full text-xs font-extrabold text-bsa-primary uppercase tracking-wider group-hover:text-bsa-secondary transition-colors"
                  >
                    <span>Explore Curriculum</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Academics Link */}
        <motion.div
          variants={fadeIn('up', 0.4)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link
            to="/course-details"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-bsa-accent hover:bg-bsa-accent/90 text-bsa-primary font-extrabold text-sm uppercase tracking-wider rounded-2xl shadow-bsa-card hover:shadow-bsa-elevated transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>View Full Course & Class Details</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default AcademicsSection;
