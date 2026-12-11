import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Sparkles, Users, Award, ShieldCheck, Heart } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import TrustBar from '../sections/TrustBar';
import FacultyTeamSection from '../sections/FacultyTeamSection';
import LeadershipOverview from '../sections/LeadershipOverview';
import Button from '../components/Button';
import { schoolInfo } from '../data/navigation';
import { fadeIn } from '../utils/motionVariants';
import PageHeader from '../components/PageHeader';

const FacultyTeamPage = () => {
  return (
    <PageTransition>
      <SEO
        title="Faculty & Team | Best School in Karmaha Dhani, District Maharajganj | MPC International Public School"
        description="Meet the highly qualified faculty and leadership at MPC International Public School — the best school in Karmaha Dhani, District Maharajganj. Dedicated to academic & ethical excellence."
        keywords="best school in karmaha dhani faculty, best school in maharajganj teachers, educators karmaha dhani, school team maharajganj"
      />
      <PageHeader
        eyebrow="ACADEMIC MENTORS & LEADERSHIP"
        title="Our Faculty & Team"
        subtitle="Dedicated educators, experienced subject specialists, and visionary leadership committed to nurturing every child's potential."
      />

      <TrustBar />
      
      {/* Main Faculty Grid Section */}
      <FacultyTeamSection isPage={true} />

      {/* Leadership Overview */}
      {/* <LeadershipOverview /> */}

      {/* Bottom CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-bsa-primary via-bsa-navy-light to-bsa-primary text-white relative overflow-hidden border-t-4 border-bsa-yellow">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10">
          <span className="text-xs font-black text-bsa-yellow uppercase tracking-widest bg-white/10 px-4 py-1.5 rounded-full border border-white/20">
            JOIN OUR ACADEMIC FAMILY
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white font-heading">
            Want to learn with our expert faculty?
          </h2>
          <p className="text-gray-300 text-sm md:text-base font-normal max-w-xl mx-auto">
            Schedule a school visit or contact our admissions team today to experience our interactive, science-driven learning environment firsthand.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <RouterLink to="/admissions">
              <Button variant="primary" size="lg" icon={Sparkles}>
                Apply for Admission
              </Button>
            </RouterLink>
            <RouterLink to="/contact">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                Contact Admissions
              </Button>
            </RouterLink>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default FacultyTeamPage;
