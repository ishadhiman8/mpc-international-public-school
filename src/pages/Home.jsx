import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import Hero from '../sections/Hero';
import TrustBar from '../sections/TrustBar';
import AboutSection from '../sections/AboutSection';
import WhyChooseUs from '../sections/WhyChooseUs';
import AcademicsSection from '../sections/AcademicsSection';
import ScienceDiscovery from '../sections/ScienceDiscovery';
import LearningExperience from '../sections/LearningExperience';
import FacilitiesSection from '../sections/FacilitiesSection';
import CampusLifeSection from '../sections/CampusLifeSection';
import AdmissionsSection from '../sections/AdmissionsSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import GallerySection from '../sections/GallerySection';
import YouTubeGallerySection from '../sections/YouTubeGallerySection';
import NewsEventsSection from '../sections/NewsEventsSection';

const Home = () => {
  return (
    <PageTransition>
      <SEO
        title="Best School in Karmaha Dhani | MPC International Public School, District Maharajganj"
        description="Welcome to MPC International Public School — recognized as the best school in Karmaha Dhani, District Maharajganj. Delivering academic rigor, ethical discipline, and holistic growth from Pre-Nursery to 8th class."
        keywords="best school in karmaha dhani, top school in maharajganj, MPC International Public School, school admissions karmaha dhani"
      />
      <Hero />
      <TrustBar />
      <AboutSection />
      <WhyChooseUs />
      <AcademicsSection />
      <ScienceDiscovery />
      <LearningExperience />
      {/* <FacilitiesSection /> */}
      {/* <CampusLifeSection /> */}
      {/* <AdmissionsSection /> */}
      <GallerySection limit={8} />
      {/* <YouTubeGallerySection /> */}
      <NewsEventsSection />
      <TestimonialsSection />
    </PageTransition>
  );
};

export default Home;
