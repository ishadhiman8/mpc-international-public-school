import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { fadeIn, staggerContainer } from '../utils/motionVariants';
import image1 from "../assets/gallery/new-images/bright-star-academy-gallery-photo66.webp";
import image2 from "../assets/gallery/new-images/bright-star-academy-gallery-photo79.jpg";
import image3 from "../assets/gallery/new-images/bright-star-academy-gallery-photo64.webp";
import image4 from "../assets/gallery/new-images/bright-star-academy19.webp";

const experiences = [
  {
    title: 'Children Activities',
    category: 'Interactive Learning',
    image: image1,
    desc: 'Fun, engaging, and activity-based learning sessions that stimulate creativity, motor skills, and teamwork.'
  },
  {
    title: 'Sports & Athletics Meet',
    category: 'Physical Fitness',
    image: image2,
    desc: 'Annual sports events promoting sportsmanship, endurance, teamwork, and healthy outdoor activities.'
  },
  {
    title: 'Cultural & Ethics Celebrations',
    category: 'Values & Heritage',
    image: image3,
    desc: 'Stage performances, music, ethical assemblies, and community drives promoting social responsibility.'
  },
  {
    title: 'Educational Field Trips',
    category: 'Experiential Visits',
    image: image4,
    desc: 'Out-of-classroom excursions to science centers, botanical gardens, and historical heritage sites.'
  }
];

const LearningExperience = ({ headingLevel = "h2" }) => {
  return (
    <section className="py-12 md:py-20 bg-bsa-bg-neutral relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeading
          eyebrow="HOLISTIC DEVELOPMENT"
          title="Beyond the Classroom:"
          highlight="Learning Experience"
          highlightColor="yellow"
          subtitle="Education at MPC International Public School extends onto sports grounds, creative stages, academic science fairs, and ethical community initiatives."
          as={headingLevel}
        />

        <motion.div
          variants={staggerContainer(0.12, 0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 pt-4"
        >
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={fadeIn('up', idx * 0.1)}
              className="group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-gray-150 shadow-bsa-subtle hover:shadow-bsa-card transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="relative h-40 sm:h-52 overflow-hidden bg-bsa-bg-neutral">
                <img
                  src={exp.image}
                  alt={`${exp.title} at MPC International Public School`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bsa-darktext/50 via-transparent to-transparent" />
                
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-bsa-primary font-extrabold text-[9px] sm:text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider border border-white/50 shadow-sm">
                  {exp.category}
                </div>
              </div>

              {/* Card Body (No Explore Activity Button) */}
              <div className="p-3.5 sm:p-5 flex flex-col justify-between flex-grow bg-white space-y-1.5 sm:space-y-2">
                <h3 className="text-sm sm:text-lg font-extrabold text-bsa-primary font-heading group-hover:text-bsa-secondary transition-colors leading-snug">
                  {exp.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-bsa-muted leading-relaxed font-sans font-medium">
                  {exp.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default LearningExperience;
