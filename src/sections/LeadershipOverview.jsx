import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { GraduationCap, ArrowRight, BookOpen, ShieldCheck, Award, Building2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { schoolInfo } from '../data/navigation';
import { fadeIn } from '../utils/motionVariants';
import managerImg from '../assets/manager.png';
import principalImg from '../assets/principal.jpeg';

const LeadershipOverview = () => {
  const manager = schoolInfo.manager || {
    name: "Dr. Vinesh Kumar",
    role: "Manager",
    qualification: "Ph.D. Chemistry, B.Ed., MBA, PGDESD (University Gold Medalist)"
  };

  return (
    <section className="py-16 md:py-24 bg-bsa-softgray relative overflow-hidden">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          eyebrow="ACADEMIC & MANAGERIAL LEADERSHIP"
          title="Leadership Desk &"
          highlight="Vision"
          highlightColor="yellow"
          subtitle="Guided by academic leaders dedicated to STEM innovation, ethical values, and holistic development."
          as="h2"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
          
          {/* MANAGER'S CARD */}
          <motion.div
            variants={fadeIn('right', 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="group bg-gradient-to-b from-white to-bsa-bg-neutral rounded-3xl p-8 shadow-bsa-card border border-bsa-yellow/20 hover:border-bsa-yellow hover:shadow-bsa-elevated transition-all duration-300 flex flex-col justify-between space-y-6 relative overflow-hidden"
          >
            {/* Top decorative gradient bar */}
            <div className="absolute top-0 left-0 w-full h-[4px] bg-bsa-yellow scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

            <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-bsa-yellow shadow-md shrink-0 bg-bsa-navy relative group-hover:scale-105 transition-transform duration-300">
                  <img src={managerImg} alt={manager.name} className="w-full h-full object-cover object-top" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-bsa-yellow/10 text-[10px] font-bold text-bsa-navy border border-bsa-yellow/35 uppercase tracking-wider">
                    <Award className="w-3 h-3 text-bsa-yellow" />
                    <span>MANAGEMENT DESK</span>
                  </div>
                  <h3 className="text-xl font-bold text-bsa-navy mt-1 group-hover:text-bsa-primary transition-colors font-heading">{manager.name}</h3>
                  <p className="text-xs font-bold text-bsa-yellow uppercase tracking-widest">{manager.role}</p>
                </div>
              </div>

              <p className="text-[11px] text-bsa-muted font-bold bg-white/80 backdrop-blur-sm p-3 rounded-xl border border-bsa-yellow/10">
                {manager.qualification}
              </p>

              <p className="text-sm text-bsa-darktext/85 leading-relaxed font-normal italic relative pl-4 border-l-2 border-bsa-yellow/45">
                "Education is not just acquiring degrees, but building character, intellect, and ethical responsibility in young minds."
              </p>
            </div>

            <div className="pt-4 border-t border-gray-100/60 flex items-center justify-between gap-4 relative z-10">
              <div className="flex items-center gap-2 text-xs font-bold text-bsa-navy">
                <Building2 className="w-4 h-4 text-bsa-yellow" />
                <span>Founding Leadership</span>
              </div>
              <Link to="/manager-message">
                <Button variant="primary" size="sm" icon={ArrowRight}>
                  Manager's Message
                </Button>
              </Link>
            </div>
          </motion.div>
 
          {/* PRINCIPAL'S CARD */}
          <motion.div
            variants={fadeIn('left', 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="group bg-gradient-to-b from-white to-bsa-bg-light rounded-3xl p-8 shadow-bsa-card border border-bsa-green/20 hover:border-bsa-green hover:shadow-bsa-elevated transition-all duration-300 flex flex-col justify-between space-y-6 relative overflow-hidden"
          >
            {/* Top decorative gradient bar */}
            <div className="absolute top-0 left-0 w-full h-[4px] bg-bsa-green scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

            <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-bsa-green shadow-md shrink-0 bg-bsa-navy relative group-hover:scale-105 transition-transform duration-300">
                  <img src={principalImg} alt={schoolInfo.principal.name} className="w-full h-full object-cover object-top" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-bsa-green/10 text-[10px] font-bold text-bsa-navy border border-bsa-green/35 uppercase tracking-wider">
                    <GraduationCap className="w-3 h-3 text-bsa-green" />
                    <span>PRINCIPAL DESK</span>
                  </div>
                  <h3 className="text-xl font-bold text-bsa-navy mt-1 group-hover:text-bsa-green transition-colors font-heading">{schoolInfo.principal.name}</h3>
                  <p className="text-xs font-bold text-bsa-green uppercase tracking-widest">{schoolInfo.principal.role}</p>
                </div>
              </div>

              <p className="text-[11px] text-bsa-muted font-bold bg-white/80 backdrop-blur-sm p-3 rounded-xl border border-bsa-green/10">
                {schoolInfo.principal.qualification}
              </p>

              <p className="text-sm text-bsa-darktext/85 leading-relaxed font-normal italic relative pl-4 border-l-2 border-bsa-green/45">
                "My goal is to create an educational atmosphere where children wake up excited to learn, perform experiments, and grow with confidence."
              </p>
            </div>

            <div className="pt-4 border-t border-gray-100/60 flex items-center justify-between gap-4 relative z-10">
              <div className="flex items-center gap-2 text-xs font-bold text-bsa-navy">
                <ShieldCheck className="w-4 h-4 text-bsa-green" />
                <span>Academic Welfare</span>
              </div>
              <Link to="/principal-message">
                <Button variant="navy" size="sm" icon={ArrowRight}>
                  Principal's Message
                </Button>
              </Link>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default LeadershipOverview;
