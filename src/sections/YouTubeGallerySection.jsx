import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Youtube, ExternalLink, Play, X } from 'lucide-react';
import { schoolYouTubeChannel, schoolVideos } from '../data/youtubeVideos';

const YouTubeGallerySection = ({ headingLevel = "h2", subHeadingLevel = "h3" }) => {
  const HeaderTag = headingLevel;
  const SubTag = subHeadingLevel;
  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <section className="py-12 md:py-20 text-white relative overflow-hidden bg-bsa-primary">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Custom Header Section */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-widest">
            <Youtube className="w-4 h-4 fill-current text-red-500" />
            <span>Official Video Gallery</span>
          </div>
          <HeaderTag className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight font-heading">
            Explore Our School <span className="text-bsa-secondary">Activity Videos</span>
          </HeaderTag>
          <p className="text-sm md:text-base text-bsa-bg-light/90 font-medium font-sans">
            Watch live recordings of scientific experiments, sports meets, cultural celebrations, and student events directly on the page.
          </p>
        </div>

        {/* Subscribe Banner Header */}
        <div className="bg-white/5 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-white/10 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 max-w-5xl mx-auto">
          <div className="flex items-center gap-3.5 text-left">
            <div className="w-12 h-12 rounded-xl bg-red-600 flex items-center justify-center text-white shadow-sm shrink-0">
              <Youtube className="w-7 h-7 fill-current" />
            </div>
            <div>
              <SubTag className="text-lg font-bold text-white font-heading">
                {schoolYouTubeChannel.channelName}
              </SubTag>
              <p className="text-xs text-bsa-bg-light/80 font-sans">
                {schoolYouTubeChannel.handle}
              </p>
            </div>
          </div>

          <a
            href={schoolYouTubeChannel.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <Youtube className="w-4 h-4 fill-current" />
            <span>Subscribe on YouTube</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Video Thumbnail Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 mx-auto max-w-full">
          {schoolVideos.map((video) => (
            <div
              key={video.id}
              onClick={() => setSelectedVideo(video)}
              className="group relative rounded-xl overflow-hidden border border-white/10 hover:border-bsa-secondary/50 transition-colors duration-300 aspect-video bg-black/60 cursor-pointer shadow-sm"
            >
              {/* Thumbnail Image */}
              <img
                src={video.thumbnail || `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                alt={`MPC International Public School Video ${video.id}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 "
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent group-hover:from-black/70 transition-opacity"></div>

              {/* Centered Play Button Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-red-600/90 group-hover:bg-red-600 text-white flex items-center justify-center transition-transform duration-300 transform group-hover:scale-110 shadow-md backdrop-blur-sm">
                  <Play className="w-6 h-6 fill-current ml-1" />
                </div>
              </div>

              {/* Bottom Badge */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
                <span className="text-[10px] font-bold text-white bg-black/50 backdrop-blur-md px-2.5 py-1 rounded border border-white/20 uppercase tracking-widest flex items-center gap-1.5">
                  <Youtube className="w-3 h-3 text-red-500 fill-current" />
                  Watch Video
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="pt-4 flex justify-center">
          <a
            href={schoolYouTubeChannel.channelUrl || "https://youtube.com/@ksaschoolactivities?si=rcE8fDWbnVdrqLlV"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-white font-bold text-sm transition-colors border border-white/20"
          >
            <Youtube className="w-5 h-5 fill-current text-red-500" />
            <span>View More Videos</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

      </div>

      {/* LIGHTBOX POPUP MODAL */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={() => setSelectedVideo(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-5 right-5 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-50"
              aria-label="Close video"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Video Container Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-4xl aspect-video rounded-xl overflow-hidden border border-white/20 shadow-2xl bg-black"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                title={`MPC International Public School Video ${selectedVideo.id}`}
                src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default YouTubeGallerySection;
