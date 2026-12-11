import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import AboutPageAboutSection from '../sections/AboutPageAboutSection';
import TrustBar from '../sections/TrustBar';
import SchoolJourney from '../sections/SchoolJourney';
import FacilitiesSection from '../sections/FacilitiesSection';
import WhyChooseUs from '../sections/WhyChooseUs';
import CampusLifeSection from '../sections/CampusLifeSection';
import AboutGallerySection from '../sections/AboutGallerySection';
import PageHeader from '../components/PageHeader';
import MissionVisionSection from '../sections/MissionVisionSection';

const About = () => {
  return (
    <PageTransition>
      <SEO
        title="About Best School in Karmaha Dhani, District Maharajganj | MPC International Public School"
        description="Learn about MPC International Public School — recognized as the best school in Karmaha Dhani, District Maharajganj. Committed to activity-based learning, discipline, and ethics."
        keywords="best school in karmaha dhani, best school in maharajganj, top school in maharajganj, about MPC International Public School maharajganj, primary education karmaha dhani"
      />
      
      <PageHeader
        eyebrow="INSTITUTIONAL HERITAGE"
        title="About MPC International Public School"
        subtitle="Building curious minds and shaping ethical futures in Karmaha Dhani, District Maharajganj."
      />

      <TrustBar />
      <AboutPageAboutSection />
      <MissionVisionSection />
      <SchoolJourney />
      <FacilitiesSection />
      <WhyChooseUs headingLevel="h3" />
    </PageTransition>
  );
};

export default About;
