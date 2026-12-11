import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { PhoneCall } from 'lucide-react';
import { motion } from 'framer-motion';
import { schoolInfo } from '../data/navigation';

const WhatsAppButton = () => {
  const phone = (schoolInfo.phones[0] || '+91 827981XXXX').replace(/\s+/g, '');
  const whatsappUrl = `https://wa.me/${(schoolInfo.whatsappPhone || '91827981XXXX').replace(/[^0-9]/g, '')}?text=Hello!%20I%20would%20like%20to%20enquire%20about%20admissions%20at%20MPC%20International%20Public%20School.`;

  return (
    <div className="fixed bottom-24 right-3 sm:bottom-8 sm:right-5 z-40 flex flex-col gap-3 items-center">
      {/* Call Button */}
      <motion.a
        href={`tel:${phone}`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-bsa-primary hover:bg-bsa-primary/90 text-white flex items-center justify-center shadow-2xl border-2 border-bsa-accent/60 group transition-all duration-300"
        aria-label="Call MPC International Public School"
        title="Call MPC International Public School"
      >
        <PhoneCall className="w-5 h-5 sm:w-6 sm:h-6 text-bsa-accent group-hover:rotate-12 transition-transform" />
      </motion.a>

      {/* WhatsApp Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center shadow-2xl border-2 border-white/60 group transition-all duration-300"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <FaWhatsapp className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
      </motion.a>
    </div>
  );
};

export default WhatsAppButton;
