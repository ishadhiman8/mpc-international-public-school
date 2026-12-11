import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import CampusLifeSection from '../sections/CampusLifeSection';
import LearningExperience from '../sections/LearningExperience';
import TestimonialsSection from '../sections/TestimonialsSection';

import PageHeader from '../components/PageHeader';

const CampusLife = () => {
  return (
    <PageTransition>
      <SEO
        title="Campus Life at Best School in Karmaha Dhani, District Maharajganj | MPC International Public School"
        description="Experience vibrant campus life, sports, science labs, and cultural events at MPC International Public School — the best school in Karmaha Dhani, District Maharajganj."
        keywords="best school in karmaha dhani campus life, best school in maharajganj activities, sports and science club maharajganj, MPC International Public School student life"
      />
      
      <PageHeader
        eyebrow="STUDENT VIBRANCY"
        title="Campus Life & Activities"
        subtitle="Where learning extends into sports, scientific curiosity, arts, ethics drives, and lifelong friendships."
      />

      <CampusLifeSection headingLevel="h2" />

      <div className="py-6 bg-bsa-warmwhite text-center">
        <h3 className="text-2xl font-extrabold text-bsa-navy font-heading">
          Interactive Student Community & Ethical Activities
        </h3>
      </div>

      <LearningExperience headingLevel="h2" />
      <TestimonialsSection headingLevel="h3" />
    </PageTransition>
  );
};

export default CampusLife;
