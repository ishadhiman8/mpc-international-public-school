import React from 'react';
import { HelpCircle, ArrowRight, PhoneCall } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import FAQSection from '../sections/FAQSection';
import Button from '../components/Button';
import { schoolInfo } from '../data/navigation';
import PageHeader from '../components/PageHeader';

const FAQ = () => {
  return (
    <PageTransition>
      <SEO
        title="FAQs | Best School in Karmaha Dhani, District Maharajganj | MPC International Public School"
        description="Find answers to common questions about admissions, fees, transport, and curriculum at MPC International Public School — the best school in Karmaha Dhani, District Maharajganj."
        keywords="best school in karmaha dhani faq, best school in maharajganj admission query, MPC International Public School fee structure, school transport maharajganj"
      />
      
      <PageHeader
        eyebrow="PARENT ASSISTANCE"
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions regarding admissions, academics, school timings, transport, and campus facilities."
      />

     

      {/* Main FAQ Accordions */}
      <FAQSection headingLevel="h2" />

      {/* Need Further Help Section */}
      <section className="py-10 md:py-16 bg-white border-t border-bsa-primary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-bsa-accent/20 text-bsa-primary flex items-center justify-center mx-auto shadow-sm">
            <HelpCircle className="w-8 h-8 text-bsa-primary" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-bsa-primary font-heading">Still Have Questions?</h2>
            <p className="text-xs sm:text-sm text-bsa-darktext/80 max-w-md mx-auto font-medium font-sans">
              Our administrative desk is happy to help you with detailed information regarding admissions and school visits.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
            <Link to="/contact">
              <Button variant="primary" size="md" icon={ArrowRight}>
                Contact Us
              </Button>
            </Link>
            <a href={schoolInfo.socials.whatsapp} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="md" icon={FaWhatsapp}>
                WhatsApp Inquiry
              </Button>
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default FAQ;
