import React from 'react';
import { motion } from 'framer-motion';
import { Camera, ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

import image1 from '../assets/gallery/new-images/bright-star-academy20.webp';
import image2 from '../assets/gallery/new-images/bright-star-academy-gallery-photo71.jpg';
import image3 from '../assets/gallery/new-images/bright-star-academy-gallery-photo66.webp';
import image4 from '../assets/gallery/new-images/bright-star-academy-gallery-photo83.jpg';
import image5 from '../assets/gallery/new-images/bright-star-academy23.webp';
import image6 from '../assets/gallery/new-images/bright-star-academy-gallery-photo78.webp';

const campusSlides = [
  {
    title: 'Interactive Classroom Discussions',
    category: 'Classroom Activities',
    image: image1,
    desc: 'Students asking questions and engaging in group learning with smart displays.'
  },
  {
    title: 'Annual Practical Science Fair',
    category: 'Science & Innovation',
    image: image2,
    desc: 'Demonstrating working projects to parents and guest evaluators.'
  },
  {
    title: 'Community Awareness Drives',
    category: 'Ethics & Community',
    image: image3,
    desc: 'Awareness rallies promoting healthy life habits and ethical citizenship.'
  },
  {
    title: 'Outdoor Athletics & Sports Meet',
    category: 'Sports & Fitness',
    image: image4,
    desc: 'Building team spirit, speed, and endurance through athletic competitions.'
  },
  {
    title: 'Creative Art & Science Crafts',
    category: 'Co-Curricular',
    image: image5,
    desc: 'Encouraging artistic expression and hands-on craft innovation.'
  },
  {
    title: 'Educational Excursions & Field Trips',
    category: 'Field Trips',
    image: image6,
    desc: 'Experiential learning visits connecting classroom concepts with real-world understanding.'
  }
];

const CampusLifeSection = ({ headingLevel = "h4" }) => {
  return (
    <section className="py-10 md:py-16 bg-bsa-bg-light relative overflow-hidden border-t border-bsa-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          eyebrow="STUDENT VIBRANCY"
          title="Life at MPC International"
          highlight="Public School"
          highlightColor="primary"
          subtitle="Explore the daily energy, celebrations, and collaborative learning moments across our campus."
          as={headingLevel}
        />

        {/* 2-Column Grid on Mobile, 3-Column on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 pt-8 sm:pt-12">
          {campusSlides.map((slide, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="institutional-card bg-white flex flex-col group overflow-hidden border border-bsa-primary/10 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-36 sm:h-56 md:h-60 overflow-hidden bg-bsa-bg-light p-1">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-white/95 backdrop-blur-md text-bsa-primary text-[9px] sm:text-[10px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider border border-bsa-primary/10 shadow-sm">
                  {slide.category}
                </div>
              </div>

              <div className="p-3 sm:p-5 flex flex-col justify-between flex-1 space-y-2">
                <div>
                  <h3 className="text-xs sm:text-base md:text-lg font-bold text-bsa-primary font-heading group-hover:text-bsa-secondary transition-colors line-clamp-2">
                    {slide.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-bsa-darktext/80 leading-relaxed font-sans line-clamp-2 hidden sm:block">
                    {slide.desc}
                  </p>
                </div>

                <div className="pt-2 sm:pt-3 border-t border-bsa-primary/10 flex items-center justify-between text-[10px] sm:text-xs font-extrabold">
                  <span className="flex items-center gap-1 text-bsa-darktext/70">
                    <Camera className="w-3.5 h-3.5 text-bsa-secondary" />
                    Campus Activity
                  </span>
                  <span className="text-bsa-primary group-hover:text-bsa-secondary transition-colors flex items-center gap-0.5">
                    View <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CampusLifeSection;
