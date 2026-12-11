import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Star, Quote, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { testimonialsData } from '../data/testimonials';

const TestimonialsSection = ({ headingLevel = "h4" }) => {
  return (
    <section className="py-10 md:py-10 bg-bsa-bg-light relative overflow-hidden border-t border-bsa-primary/5">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          eyebrow="PARENT REVIEWS"
          title="What Parents Say About"
          highlight="MPC International Public School"
          highlightColor="primary"
          subtitle="Hear directly from families who trust us with their children's education and ethical growth."
          as={headingLevel}
        />

        <div className="pt-8 pb-8">
          <Swiper
            modules={[Autoplay ]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-10"
          >
            {testimonialsData.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="bg-white rounded-xl p-6 shadow-sm border border-bsa-primary/10 flex flex-col justify-between h-[260px] institutional-card">
                  
                  <div>
                    {/* Star Rating & Quote Icon */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1">
                        {[...Array(item.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-bsa-secondary text-bsa-secondary" />
                        ))}
                      </div>
                      <Quote className="w-8 h-8 text-bsa-primary/10" />
                    </div>

                    <p className="text-sm text-bsa-muted leading-relaxed font-medium italic font-sans line-clamp-4">
                      "{item.content}"
                    </p>
                  </div>

                  {/* Parent info */}
                  <div className="pt-4 border-t border-bsa-primary/10 flex items-center justify-between mt-4">
                    <div>
                      <h5 className="text-base font-bold text-bsa-primary font-heading">{item.name}</h5>
                      <p className="text-xs text-bsa-secondary font-bold tracking-wide">{item.role}</p>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-bsa-muted font-bold tracking-wide">
                      <MapPin className="w-3 h-3 text-bsa-primary" />
                      <span>{item.location}</span>
                    </div>
                  </div>

                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
