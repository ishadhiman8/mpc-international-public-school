import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { faqItems } from '../data/faq';

const FAQSection = ({ headingLevel = "h2" }) => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="py-10 md:py-16 bg-bsa-bg-neutral relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeading
          eyebrow="PARENT FREQUENT QUESTIONS"
          title="Frequently Asked"
          highlight="Questions"
          highlightColor="primary"
          subtitle="This section helps parents and guardians understand MPC International Public School better. We have answered the most common questions regarding admissions, curriculum, transport, and campus ethics."
          as={headingLevel}
        />

        <div className="space-y-3.5 pt-8 sm:pt-10">
          {faqItems.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`bg-white rounded-2xl overflow-hidden shadow-sm border transition-all duration-300 ${
                  isOpen ? 'border-bsa-primary/30 shadow-md ring-2 ring-bsa-primary/10' : 'border-bsa-primary/10 hover:border-bsa-primary/25'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-bsa-primary hover:text-bsa-secondary transition-colors focus:outline-none font-heading"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className={`w-5 h-5 shrink-0 transition-colors ${isOpen ? 'text-bsa-secondary' : 'text-bsa-accent'}`} />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-bsa-primary shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-bsa-secondary' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-4 sm:px-5 pb-5 pt-0 text-xs sm:text-sm text-bsa-darktext/85 leading-relaxed font-medium font-sans border-t border-gray-100 mt-1 pt-3">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQSection;
