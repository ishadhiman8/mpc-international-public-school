import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, MapPin, User, Tag, CheckCircle2, Sparkles, BookOpen } from 'lucide-react';

const NewsModal = ({ item, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!item) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
        
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-bsa-navy/80 backdrop-blur-md"
        />

        {/* Modal Dialog Content Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 320 }}
          className="relative bg-white text-bsa-darktext rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden z-10 border-4 border-bsa-yellow/40 max-h-[92vh] flex flex-col my-auto"
        >
          
          {/* Compact Hero Banner Header */}
          <div className="relative h-40 sm:h-48 w-full overflow-hidden bg-bsa-navy shrink-0">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bsa-navy via-bsa-navy/60 to-black/30"></div>

            {/* Top Close Button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white text-white hover:text-bsa-navy backdrop-blur-md flex items-center justify-center transition-all shadow-md z-20"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header Title & Badges */}
            <div className="absolute bottom-3 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6 space-y-1.5 z-10">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="bg-bsa-yellow text-bsa-navy font-black text-[11px] px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
                  <Tag className="w-3 h-3 text-bsa-green" />
                  {item.category}
                </span>
                <span className="bg-white/20 text-white backdrop-blur-sm font-semibold text-[11px] px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-bsa-yellow" />
                  {item.date}
                </span>
              </div>
              <h4 className="text-xl sm:text-2xl md:text-3xl font-black text-white leading-tight drop-shadow-sm font-heading">
                {item.title}
              </h4>
            </div>
          </div>

          {/* MAIN EXPANDED READING AREA */}
          <div className="p-5 sm:p-8 overflow-y-auto space-y-6 flex-1 text-bsa-darktext">
            
            {/* Meta Info Strip */}
            {(item.venue || item.organizer) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-2xl bg-bsa-softgray border border-bsa-navy/10 text-xs">
                {item.venue && (
                  <div className="flex items-center gap-2.5 text-bsa-navy font-medium">
                    <MapPin className="w-4 h-4 text-bsa-yellow shrink-0" />
                    <div>
                      <span className="font-bold block text-gray-500 uppercase text-[10px]">Venue</span>
                      <span>{item.venue}</span>
                    </div>
                  </div>
                )}
                {item.organizer && (
                  <div className="flex items-center gap-2.5 text-bsa-navy font-medium">
                    <User className="w-4 h-4 text-bsa-green shrink-0" />
                    <div>
                      <span className="font-bold block text-gray-500 uppercase text-[10px]">Organized By</span>
                      <span>{item.organizer}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Key Summary Quote */}
            <div className="p-4 rounded-2xl bg-bsa-yellow/15 border-l-4 border-bsa-yellow text-sm font-bold text-bsa-navy leading-relaxed flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-bsa-navy shrink-0 mt-0.5" />
              <p>"{item.summary}"</p>
            </div>

            {/* Comprehensive Article Body */}
            <div className="space-y-4 text-sm sm:text-base text-gray-800 leading-relaxed font-normal">
              {item.fullDetails ? (
                item.fullDetails.map((paragraph, index) => (
                  <p key={index} className="leading-relaxed">
                    {paragraph}
                  </p>
                ))
              ) : (
                <p className="leading-relaxed">{item.content}</p>
              )}
            </div>

            {/* Key Takeaways & Highlights */}
            {item.highlights && item.highlights.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-gray-200">
                <h4 className="text-sm font-black text-bsa-navy uppercase tracking-wider flex items-center gap-2 font-heading">
                  <Sparkles className="w-4 h-4 text-bsa-yellow" />
                  Key Event Highlights & Objectives
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {item.highlights.map((highlight, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-gray-800 bg-bsa-softgray p-3.5 rounded-2xl border border-bsa-navy/10"
                    >
                      <CheckCircle2 className="w-4 h-4 text-bsa-green shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Footer Bar */}
          <div className="px-6 py-3.5 bg-bsa-softgray border-t border-gray-200 flex items-center justify-between gap-4 shrink-0">
            <span className="text-xs font-bold text-gray-500">
              MPC International Public School Official News & Updates
            </span>
            <button
              onClick={onClose}
              className="px-6 py-2 rounded-xl bg-bsa-navy hover:bg-bsa-navy-dark text-white font-bold text-xs transition-colors shadow-md"
            >
              Close Reader
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default NewsModal;
