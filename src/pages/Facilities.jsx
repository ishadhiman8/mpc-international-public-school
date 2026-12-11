import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import FacilitiesSection from '../sections/FacilitiesSection';
import ScienceDiscovery from '../sections/ScienceDiscovery';

import PageHeader from '../components/PageHeader';

const Facilities = () => {
  return (
    <PageTransition>
      <SEO
        title="Facilities | Best School in Karmaha Dhani, District Maharajganj | MPC International Public School"
        description="Explore modern science labs, computer lab, library, sports ground, and safe transport at MPC International Public School — the best school in Karmaha Dhani, District Maharajganj."
        keywords="best school in karmaha dhani facilities, science lab school maharajganj, computer lab maharajganj school, best english medium school karmaha dhani infrastructure"
      />
      
      <PageHeader
        eyebrow="CAMPUS INFRASTRUCTURE"
        title="Facilities & Resources"
        subtitle="Equipped with modern science labs, computer rooms, smart classrooms, library, and safe transportation."
      />

      <FacilitiesSection headingLevel="h2" />

      <div className="py-6 bg-bsa-warmwhite text-center space-y-2">
        <h3 className="text-2xl font-extrabold text-bsa-navy font-heading">
          Advanced Practical Learning Environments
        </h3>
        <h3 className="text-sm font-bold text-bsa-green uppercase tracking-wider font-heading">
          Fostering Scientific Discovery & Digital Literacy
        </h3>
      </div>

      <ScienceDiscovery headingLevel="h2" />
    </PageTransition>
  );
};

export default Facilities;
