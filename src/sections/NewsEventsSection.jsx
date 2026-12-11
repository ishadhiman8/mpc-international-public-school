import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Bell, Tag } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { newsAndEvents } from '../data/events';
import { fadeIn, staggerContainer } from '../utils/motionVariants';
import NewsModal from '../components/NewsModal';

const NewsEventsSection = () => {
  const [selectedNews, setSelectedNews] = useState(null);

  return (
    <section className="py-10 md:py-16 bg-bsa-bg-neutral relative overflow-hidden border-t border-bsa-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          eyebrow="ANNOUNCEMENTS & UPDATES"
          title="School News &"
          highlight="Upcoming Events"
          highlightColor="primary"
          subtitle="Stay informed about campus activities, community campaigns, and examination schedules."
        />

        <motion.div
          variants={staggerContainer(0.15, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 pt-8 sm:pt-12"
        >
          {newsAndEvents.map((item, index) => (
            <motion.div
              key={item.id}
              variants={fadeIn('up', index * 0.1)}
              onClick={() => setSelectedNews(item)}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-bsa-primary/10 flex flex-col justify-between group cursor-pointer institutional-card"
            >
              <div>
                <div className="relative h-36 sm:h-52 overflow-hidden bg-bsa-bg-neutral p-1">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-xl transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-white/95 backdrop-blur-md text-bsa-primary font-extrabold text-[9px] sm:text-[10px] px-2.5 py-1 rounded-md uppercase flex items-center gap-1 shadow-sm border border-bsa-primary/10 tracking-wider">
                    <Tag className="w-3 h-3 text-bsa-accent" />
                    <span>{item.category}</span>
                  </div>
                </div>

                <div className="p-3 sm:p-5 space-y-2">
                  <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-extrabold text-bsa-darktext/70">
                    <Calendar className="w-3.5 h-3.5 text-bsa-secondary shrink-0" />
                    <span>{item.date}</span>
                  </div>

                  <h3 className="text-xs sm:text-base md:text-lg font-bold text-bsa-primary group-hover:text-bsa-secondary transition-colors leading-snug font-heading line-clamp-2">
                    {item.title}
                  </h3>

                  <p className="text-[11px] sm:text-xs text-bsa-darktext/80 leading-relaxed font-sans line-clamp-2 hidden sm:block">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="p-3 sm:p-5 pt-0 mt-2 sm:mt-4 border-t border-bsa-primary/10">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedNews(item);
                  }}
                  className="w-full py-2 sm:py-2.5 rounded-xl bg-bsa-bg-neutral group-hover:bg-bsa-primary group-hover:text-white text-bsa-primary font-extrabold text-[10px] sm:text-xs flex items-center justify-center gap-1.5 transition-all border border-bsa-primary/15 group-hover:border-bsa-primary mt-2"
                >
                  <span>Read Full Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </motion.div>
          ))}
        </motion.div>

        {/* Modal for Full Update display */}
        {selectedNews && (
          <NewsModal
            item={selectedNews}
            onClose={() => setSelectedNews(null)}
          />
        )}

      </div>
    </section>
  );
};

export default NewsEventsSection;
