import React from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import YouTubeGallerySection from '../sections/YouTubeGallerySection';
import { Youtube } from 'lucide-react';

import PageHeader from '../components/PageHeader';

const VideoGallery = () => {
  return (
    <PageTransition>
      <SEO
        title="Video Gallery | Best School in Karmaha Dhani, District Maharajganj | MPC International Public School"
        description="Watch official video recordings of science projects, annual functions, and campus events at MPC International Public School — the best school in Karmaha Dhani, District Maharajganj."
        keywords="best school in karmaha dhani videos, best school in maharajganj youtube, MPC International Public School video gallery, school activity videos maharajganj"
      />
      
      <PageHeader
        eyebrow="YOUTUBE VIDEO GALLERY"
        title="School Video Gallery"
        subtitle="Watch official activity recordings, science experiments, Nasha Mukt campaigns, and cultural event videos from our official channel."
      />

      <div className="py-6 bg-bsa-warmwhite text-center space-y-2">
        <h2 className="text-2xl font-extrabold text-bsa-navy font-heading">Live Science Demonstrations & Campus Events</h2>
        <h3 className="text-sm font-bold text-bsa-green uppercase tracking-wider font-heading">Subscribe to MPC International Public School YouTube Channel</h3>
      </div>

      <YouTubeGallerySection headingLevel="h2" subHeadingLevel="h3" />
    </PageTransition>
  );
};

export default VideoGallery;
