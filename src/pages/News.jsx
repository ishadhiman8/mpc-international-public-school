import React, { useState } from 'react';
import PageTransition from '../components/PageTransition';
import SEO from '../components/SEO';
import NewsEventsSection from '../sections/NewsEventsSection';
import { newsAndEvents } from '../data/events';
import { Calendar, Tag, ArrowRight } from 'lucide-react';
import NewsModal from '../components/NewsModal';

import PageHeader from '../components/PageHeader';

const News = () => {
  const [activeModalItem, setActiveModalItem] = useState(null);

  return (
    <PageTransition>
      <SEO
        title="News & Events | Best School in Karmaha Dhani, District Maharajganj | MPC International Public School"
        description="Stay updated with announcements, events, exam schedules, and activities at MPC International Public School — the best school in Karmaha Dhani, District Maharajganj."
        keywords="best school in karmaha dhani news, best school in maharajganj events, MPC International Public School circulars, school updates maharajganj"
      />
      
      <PageHeader
        eyebrow="UPDATES & EVENTS"
        title="News & Announcements"
        subtitle="Stay updated with official notifications, events, sports meets, and ethics community drives."
      />

      <div className="py-4 bg-bsa-softgray text-center space-y-1">
        <h3 className="text-xl font-extrabold text-bsa-navy font-heading">Official School Circulars & Calendar</h3>
      </div>

      <NewsEventsSection />

      {/* Detailed News List */}
      <section className="py-16 bg-bsa-warmwhite">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold text-bsa-navy border-b border-bsa-navy/10 pb-4 font-heading">
              Recent Announcements Detail
            </h2>
            <h3 className="text-xs font-bold text-bsa-green uppercase tracking-wider font-heading">
              Community & Cultural Events Log
            </h3>
          </div>

          <div className="space-y-4">
            {newsAndEvents.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveModalItem(item)}
                className="bg-white rounded-3xl p-6 sm:p-8 shadow-bsa-card border border-bsa-navy/10 flex flex-col md:flex-row gap-6 items-center hover:border-bsa-yellow transition-all duration-300 cursor-pointer group"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full md:w-64 h-48 rounded-2xl object-cover group-hover:scale-102 transition-transform duration-300"
                />
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-3 text-xs font-bold text-bsa-muted">
                    <span className="bg-bsa-yellow/20 text-bsa-navy px-2.5 py-1 rounded-full uppercase">{item.category}</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-bsa-yellow" />
                      {item.date}
                    </span>
                  </div>
                  <h4 className="text-xl font-extrabold text-bsa-navy group-hover:text-bsa-green transition-colors font-heading">{item.title}</h4>
                  <p className="text-sm text-bsa-darktext/80 leading-relaxed font-normal">{item.content}</p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveModalItem(item);
                      }}
                      className="px-4 py-2 rounded-xl bg-bsa-primary text-white hover:bg-bsa-navy-dark text-xs font-bold flex items-center gap-2 transition-colors shadow-sm"
                    >
                      <span>Read Full Update & Highlights</span>
                      <ArrowRight className="w-3.5 h-3.5 text-bsa-yellow" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal View for Full News Content */}
      {activeModalItem && (
        <NewsModal
          item={activeModalItem}
          onClose={() => setActiveModalItem(null)}
        />
      )}
    </PageTransition>
  );
};

export default News;
