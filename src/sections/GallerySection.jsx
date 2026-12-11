import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ImageLightbox from '../components/ImageLightbox';
import { galleryItems } from '../data/gallery';

const GallerySection = ({ limit }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const displayedItems = limit ? galleryItems.slice(0, limit) : galleryItems;

  const openLightbox = (item, idx) => {
    setSelectedImage(item);
    setLightboxIndex(idx);
  };

  const handlePrev = () => {
    const prevIdx = (lightboxIndex - 1 + displayedItems.length) % displayedItems.length;
    setLightboxIndex(prevIdx);
    setSelectedImage(displayedItems[prevIdx]);
  };

  const handleNext = () => {
    const nextIdx = (lightboxIndex + 1) % displayedItems.length;
    setLightboxIndex(nextIdx);
    setSelectedImage(displayedItems[nextIdx]);
  };

  return (
    <section className="py-12 md:py-16 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          eyebrow="PHOTO GALLERY"
          title="Moments of Learning &"
          highlight="Celebration"
          highlightColor="yellow"
          subtitle="Explore visual glimpses of active student learning, academic fairs, sports meets, and ethics drives."
          as="h2"
        />

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mt-8">
          <AnimatePresence>
            {displayedItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id || idx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => openLightbox(item, idx)}
                className="group relative rounded-2xl overflow-hidden shadow-bsa-subtle bg-bsa-bg-neutral h-44 sm:h-64 cursor-pointer border border-gray-50 hover:shadow-bsa-card transition-all duration-300"
              >
                <img
                  src={item.image}
                  alt={item.title || "MPC International Public School Gallery"}
                  className="w-full h-full object-cover rounded-xl transform group-hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-bsa-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex items-center justify-center">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/95 rounded-full flex items-center justify-center text-bsa-primary transform scale-50 group-hover:scale-100 transition-transform duration-300 shadow-md">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <ImageLightbox
          isOpen={!!selectedImage}
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
          onPrev={handlePrev}
          onNext={handleNext}
          hasPrev={displayedItems.length > 1}
          hasNext={displayedItems.length > 1}
        />

      </div>
    </section>
  );
};

export default GallerySection;
