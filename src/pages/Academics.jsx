import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import AcademicsSection from '../sections/AcademicsSection';
import ScienceDiscovery from '../sections/ScienceDiscovery';
import { coreSubjects } from '../data/academics';
import { FlaskConical, Calculator, BookOpen, HeartHandshake } from 'lucide-react';

const iconMap = {
  FlaskConical: FlaskConical,
  Calculator: Calculator,
  BookOpen: BookOpen,
  HeartHandshake: HeartHandshake
};

import PageHeader from '../components/PageHeader';

const Academics = () => {
  return (
    <PageTransition>
      <SEO
        title="Academics at Best School in Karmaha Dhani, District Maharajganj | MPC International Public School"
        description="Explore academic programs from Pre-Nursery to 8th class at the best school in Karmaha Dhani, District Maharajganj. Activity-based curriculum aligned with NEP-2020."
        keywords="best school in karmaha dhani academics, top school in maharajganj curriculum, best english medium school in maharajganj, primary education karmaha dhani"
      />
      
      <PageHeader
        eyebrow="NEP-2020 CURRICULUM"
        title="Academic Programs"
        subtitle="Pre-Nursery (Play Group) up to Class 8th — Blending academic excellence with ethical character development."
      />

      <AcademicsSection headingLevel="h2" subHeadingLevel="h3" />

      {/* Core Subjects Section */}
      <section className="py-16 bg-bsa-softgray">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="CURRICULUM PILLARS"
            title="Core Subjects &"
            highlight="Skill Foundations"
            highlightColor="green"
            subtitle="Designed to cultivate analytical thinking, linguistic fluency, and moral values."
            as="h2"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreSubjects.map((sub, idx) => {
              const Icon = iconMap[sub.icon] || BookOpen;
              return (
                <div key={idx} className="bg-white rounded-2xl p-6 shadow-bsa-soft border border-bsa-navy/10 space-y-3 hover:border-bsa-yellow transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-bsa-yellow/20 text-bsa-navy flex items-center justify-center font-bold">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-extrabold text-bsa-navy font-heading">{sub.title}</h4>
                  <p className="text-xs text-bsa-muted leading-relaxed">{sub.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ScienceDiscovery headingLevel="h3" />
    </PageTransition>
  );
};

export default Academics;
