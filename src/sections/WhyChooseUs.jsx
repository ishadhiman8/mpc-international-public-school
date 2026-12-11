import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Atom, Users, Heart, Lock, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import { fadeIn, staggerContainer } from '../utils/motionVariants';

const featureCards = [
  {
    icon: ShieldCheck,
    title: 'Education With Ethics',
    description: 'Instilling moral values, empathy, truthfulness, and strong personal character in every student.',
    color: 'text-bsa-primary',
    bg: 'bg-bsa-primary/10',
    border: 'group-hover:border-bsa-primary/30',
    badge: 'Core Motto'
  },
  {
    icon: Atom,
    title: 'Practical Science & STEM',
    description: 'Interactive science labs and activity-based learning that inspire curiosity and problem-solving.',
    color: 'text-bsa-secondary',
    bg: 'bg-bsa-secondary/10',
    border: 'group-hover:border-bsa-secondary/30',
    badge: 'Innovation'
  },
  {
    icon: Users,
    title: 'Dedicated Educators',
    description: 'Experienced, compassionate teachers committed to individualized care and academic excellence.',
    color: 'text-bsa-green',
    bg: 'bg-bsa-green/10',
    border: 'group-hover:border-bsa-green/30',
    badge: 'Expert Faculty'
  },
  {
    icon: Heart,
    title: 'Holistic Development',
    description: 'Balanced focus on sports, creative arts, cultural activities, and leadership skills.',
    color: 'text-bsa-primary',
    bg: 'bg-bsa-primary/10',
    border: 'group-hover:border-bsa-primary/30',
    badge: 'All-Round Growth'
  },
  {
    icon: Lock,
    title: 'Safe & Secure Campus',
    description: 'CCTV surveillance, green environment, and a supportive, disciplined learning atmosphere.',
    color: 'text-bsa-secondary',
    bg: 'bg-bsa-secondary/10',
    border: 'group-hover:border-bsa-secondary/30',
    badge: 'Safe Environment'
  },
  {
    icon: Award,
    title: 'Recognized Curriculum',
    description: 'Government-recognized structured education from Pre-Nursery to Class 8th.',
    color: 'text-bsa-green',
    bg: 'bg-bsa-green/10',
    border: 'group-hover:border-bsa-green/30',
    badge: 'Govt. Recognized'
  }
];

const WhyChooseUs = ({ headingLevel = "h2" }) => {
  return (
    <section className="py-10 md:py-16 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-bsa-secondary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-bsa-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeading
          eyebrow="WHY CHOOSE MPC International Public School"
          title="Empowering Students for"
          highlight="Lifelong Success"
          highlightColor="yellow"
          subtitle="Discover why families across Karmaha Dhani and District Maharajganj trust MPC International Public School for foundational excellence, moral values, and future readiness."
          as={headingLevel}
        />

        <motion.div
          variants={staggerContainer(0.1, 0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8 pt-4"
        >
          {featureCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={index}
                variants={fadeIn('up', index * 0.1)}
                className={`group relative bg-bsa-bg-neutral hover:bg-white p-3 sm:p-4 rounded-2xl sm:rounded-3xl border border-gray-150 ${card.border} shadow-bsa-subtle hover:shadow-bsa-card transition-all duration-300 flex flex-col justify-between overflow-hidden`}
              >
                <div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3 sm:mb-6">
                    <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl ${card.bg} flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 shadow-sm`}>
                      <Icon className={`w-5 h-5 sm:w-7 sm:h-7 ${card.color}`} strokeWidth={2} />
                    </div>
                    
                    <span className="text-[9px] sm:text-[11px] font-extrabold uppercase tracking-wider text-bsa-muted bg-white border border-gray-200 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full group-hover:bg-bsa-accent/20 group-hover:text-bsa-primary transition-colors whitespace-nowrap self-start sm:self-auto">
                      {card.badge}
                    </span>
                  </div>

                  <div className="space-y-1.5 sm:space-y-3">
                    <h3 className="text-sm sm:text-xl font-extrabold text-bsa-primary tracking-tight font-heading group-hover:text-bsa-primary transition-colors leading-snug">
                      {card.title}
                    </h3>

                    <p className="text-[11px] sm:text-sm text-bsa-muted leading-relaxed font-sans font-medium">
                      {card.description}
                    </p>
                  </div>
                </div>
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-bsa-primary via-bsa-secondary to-bsa-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          variants={fadeIn('up', 0.4)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link
            to="/about"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-bsa-primary hover:bg-bsa-primary/90 text-white font-extrabold text-sm uppercase tracking-wider rounded-2xl shadow-bsa-card hover:shadow-bsa-elevated transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <span>Discover Our Academic Vision</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
