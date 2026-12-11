import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Award, GraduationCap, Atom, ShieldCheck } from 'lucide-react';
import { fadeIn, staggerContainer } from '../utils/motionVariants';

const trustItems = [
  {
    icon: Award,
    title: 'CBSE Board',
    subtitle: 'Recognised School'
  },
  {
    icon: GraduationCap,
    title: 'Pre-Nursery to Class 8th',
    subtitle: 'Comprehensive foundation'
  },
  {
    icon: Atom,
    title: 'Practical Science Focus',
    subtitle: 'Activity-based STEM learning'
  },
  {
    icon: ShieldCheck,
    title: 'Moral & Character Building',
    subtitle: 'Character & values development'
  }
];

const TrustBar = () => {
  return (
    <section className="bg-bsa-primary py-10 text-white relative z-20 border-y-4 border-bsa-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6 text-center"
        >
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                variants={fadeIn('up', index * 0.1)}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-bsa-accent/50 hover:bg-white/10 transition-all duration-300 flex flex-col items-center justify-center group"
              >
                <div className="w-12 h-12 rounded-xl bg-bsa-accent/20 text-bsa-accent flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-bsa-accent group-hover:text-bsa-primary transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-extrabold text-white tracking-tight mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-300 font-medium">
                  {item.subtitle}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default TrustBar;
