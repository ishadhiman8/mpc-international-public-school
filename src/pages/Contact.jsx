import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import ContactSection from '../sections/ContactSection';
import PageHeader from '../components/PageHeader';

const Contact = () => {
  return (
    <PageTransition>
      <SEO
        title="Contact Best School in Karmaha Dhani, District Maharajganj | MPC International Public School"
        description="Get in touch with MPC International Public School — the best school in Karmaha Dhani, District Maharajganj. Find phone numbers, location map, and visit our campus today."
        keywords="best school in karmaha dhani contact, best school in maharajganj location, contact MPC International Public School, school address karmaha dhani maharajganj"
      />
      
      <PageHeader
        eyebrow="COMMUNICATION DESK"
        title="Contact Us"
        subtitle="Reach out to our campus desk in Karmaha Dhani, District Maharajganj for admissions, tours, or general inquiries."
      />

      <ContactSection headingLevel="h2" />
    </PageTransition>
  );
};

export default Contact;
