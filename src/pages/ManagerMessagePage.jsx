import React from 'react';
import { motion } from 'framer-motion';
import { Quote, GraduationCap, ShieldCheck, Award, Heart, CheckCircle2, ArrowRight, Sparkles, Building2, BookOpenCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import Button from '../components/Button';
import { schoolInfo } from '../data/navigation';
import { fadeIn, staggerContainer } from '../utils/motionVariants';
import PageHeader from '../components/PageHeader';
import managerPhoto from '../assets/manager.png';

const ManagerMessagePage = () => {
  const manager = schoolInfo.manager || {
    name: "Dr. Vinesh Kumar",
    role: "Manager",
    qualification: "Ph.D. Chemistry, B.Ed., MBA, PGDESD (University Gold Medalist)"
  };

  return (
    <PageTransition>
      <SEO
        title="Manager's Message | Best School in Karmaha Dhani, District Maharajganj | MPC International Public School"
        description="Read the message from Manager Dr. Vinesh Kumar on institutional vision, ethical foundation, and academic excellence at MPC International Public School in Karmaha Dhani, District Maharajganj."
        keywords="manager message dr vinesh kumar, MPC International Public School manager, best school in karmaha dhani leadership, maharajganj school management, dr vinesh kumar gold medalist"
      />

      <PageHeader
        eyebrow="LEADERSHIP & VISION"
        title="Manager's Message"
        subtitle="Guiding young minds through activity-based learning, scientific curiosity, and firm ethical foundations."
      />

      {/* Main Content Section */}
      <section className="py-16 md:py-24 bg-bsa-warmwhite relative">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* LEFT: MANAGER PROFILE CARD */}
            <motion.div
              variants={fadeIn('right', 0.2)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="lg:col-span-5 relative"
            >
              <div className="bg-bsa-navy text-white rounded-3xl p-6 sm:p-8 shadow-2xl border-4 border-bsa-yellow/40 space-y-6 relative overflow-hidden sticky top-28">
                
                {/* Manager Portrait Frame */}
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-full rounded-2xl overflow-hidden border-2 border-bsa-yellow/60 shadow-xl bg-bsa-navy-dark relative group aspect-[4/5] sm:aspect-square md:aspect-[4/5]">
                    <img
                      src={managerPhoto}
                      alt={`${manager.name} - Manager of MPC International Public School`}
                      className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="text-2xl font-black text-white font-heading">{manager.name}</h2>
                    <p className="text-xs font-extrabold text-bsa-yellow uppercase tracking-wider">{manager.role}</p>
                    <p className="text-xs text-gray-300 font-semibold leading-relaxed px-2 bg-white/5 py-1.5 rounded-lg border border-white/10 mt-1">
                      {manager.qualification}
                    </p>
                  </div>
                </div>

                {/* Badges / Highlights */}
                <div className="pt-2 border-t border-white/10 space-y-3">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-10 h-10 rounded-lg bg-bsa-yellow/20 text-bsa-yellow flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">University Gold Medalist</div>
                      <div className="text-[11px] text-gray-300">Ph.D. Chemistry & Academic Excellence</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-10 h-10 rounded-lg bg-bsa-green/20 text-bsa-green flex items-center justify-center shrink-0">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">Institutional Builder</div>
                      <div className="text-[11px] text-gray-300">Championing STEM & Ethics</div>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/10 text-center border border-white/10 text-xs font-bold text-bsa-yellow uppercase tracking-widest flex items-center justify-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-bsa-green" />
                  <span>{schoolInfo.tagline}</span>
                </div>

              </div>
            </motion.div>

            {/* RIGHT: DETAILED MESSAGE CONTENT */}
            <motion.div
              variants={staggerContainer(0.15, 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="lg:col-span-7 space-y-6"
            >
              
              <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-bsa-card border border-bsa-navy/10 space-y-6">
                
                <div className="flex items-center gap-3 text-bsa-navy">
                  <div className="w-12 h-12 rounded-2xl bg-bsa-yellow/20 text-bsa-navy flex items-center justify-center shrink-0">
                    <Quote className="w-6 h-6 text-bsa-navy" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-bsa-green uppercase tracking-wider">Manager's Address</span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-bsa-navy font-heading">Building Academic Excellence & Ethical Values</h2>
                  </div>
                </div>

                <div className="space-y-2 text-base text-bsa-darktext/90 leading-relaxed font-normal">
                  <p className="font-semibold text-bsa-navy text-lg">
                    Dear Parents, Guardians, Students, and Well-Wishers,
                  </p>
                  
                  <p className="text-justify">
                    It gives me immense pride and joy to welcome you to <strong>MPC International Public School</strong>. Since our inception in Karmaha Dhani, District Maharajganj, our founding ethos has been centered around providing accessible, high-quality, and ethics-based education that prepares young minds for tomorrow’s global challenges.
                  </p>
                  
                  <h3 className="text-xl font-extrabold text-bsa-navy pt-2 flex items-center gap-2 font-heading">
                    <BookOpenCheck className="w-5 h-5 text-bsa-green" />
                    Our Core Philosophy & Vision
                  </h3>
                  
                  <p className="text-justify">
                    As a doctorate in Chemistry and an advocate for practical education, I firmly believe that true learning begins with curiosity. Education should not be confined to rote learning or textbook memory. At MPC International Public School, we encourage experiential learning where students engage in hands-on science experiments, digital learning, sports, and cultural development.
                  </p>
                  
                  <h3 className="text-sm font-bold text-bsa-green uppercase tracking-wider font-heading">
                    Fostering Character, Discipline & Innovation
                  </h3>
                  
                  <p className="text-justify">
                    Along with academic rigor, we place utmost emphasis on moral integrity, civic responsibility, and social awareness. Initiatives like our <em>Nasha Mukt Vidhyalaya</em> drive reinforce the values of self-discipline and community wellness in every child.
                  </p>
                </div>

                {/* Key Management Pillars */}
                <div className="p-2 rounded-2xl bg-bsa-softgray border-l-4 border-bsa-yellow space-y-4">
                  <h3 className="text-base font-extrabold text-bsa-navy font-heading">Our Key Institutional Pillars:</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold text-bsa-darktext">
                    <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                      <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                      <span>State-of-the-Art Science & Computer Labs</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                      <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                      <span>Dedicated & Highly Qualified Faculty</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                      <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                      <span>NEP-2020 Experiential Learning Framework</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                      <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0" />
                      <span>Safe, Disciplined & Nurturing Campus</span>
                    </div>
                  </div>
                </div>

                {/* Manager Signature Block */}
                <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-black text-bsa-navy font-heading">{manager.name}</h3>
                    <p className="text-xs text-bsa-green font-bold">{manager.role} • MPC International Public School</p>
                    <p className="text-[11px] text-bsa-muted mt-0.5">{manager.qualification}</p>
                    <p className="text-[11px] text-bsa-muted">Karmaha Dhani, District Maharajganj</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link to="/principal-message">
                      <Button variant="outline" size="sm" icon={ArrowRight}>
                        Principal's Message
                      </Button>
                    </Link>
                    <Link to="/contact">
                      <Button variant="primary" size="sm">
                        Contact Us
                      </Button>
                    </Link>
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

export default ManagerMessagePage;
