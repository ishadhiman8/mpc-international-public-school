import React from 'react';
import { motion } from 'framer-motion';
import { fadeIn } from '../utils/motionVariants';

const SectionHeading = ({
  eyebrow = "MPC International Public School",
  title = "",
  highlight = "",
  highlightColor = "yellow", // 'yellow' | 'green' | 'navy'
  subtitle = "",
  centered = true,
  className = "",
  as: Component = "h4"
}) => {
  const getHighlightClass = () => {
    switch (highlightColor) {
      case 'green':
        return 'text-bsa-green underline decoration-bsa-accent decoration-4 underline-offset-4';
      case 'navy':
        return 'text-bsa-primary underline decoration-bsa-green decoration-4 underline-offset-4';
      case 'gold':
        return 'text-bsa-gold underline decoration-bsa-gold decoration-2 underline-offset-8';
      case 'yellow':
        return 'text-bsa-primary underline decoration-bsa-accent decoration-2 underline-offset-8';
      default:
        return 'text-bsa-primary underline decoration-bsa-accent decoration-2 underline-offset-8';
    }
  };

  return (
    <motion.div
      variants={fadeIn('up', 0.1)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className={`mb-8 md:mb-10 ${centered ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <div
          className="
            inline-flex
            items-center
            gap-3
            mb-4
            px-4
            py-2
            bg-white/80
            backdrop-blur-sm
            border
            border-bsa-primary/15
            rounded-full
            shadow-bsa-subtle
          "
        >
          <span className="relative flex h-2.5 w-2.5">
            <span
              className="
                absolute
                inline-flex
                h-full
                w-full
                rounded-full
                bg-bsa-accent
                opacity-70
                animate-ping
              "
            />
            <span
              className="
                relative
                inline-flex
                rounded-full
                h-2.5
                w-2.5
                bg-bsa-accent
              "
            />
          </span>

          <span
            className="
              text-[9px]
              sm:text-[10px]
              font-bold
              tracking-[0.22em]
              text-bsa-primary
              uppercase
            "
          >
            {eyebrow}
          </span>
        </div>
      )}
      
      <Component className="text-2xl md:text-4xl lg:text-4xl font-extrabold  leading-tight tracking-tight mb-4">
        {title}{' '}
        {highlight && (
          <span className={getHighlightClass()}>
            {highlight}
          </span>
        )}
      </Component>

      {subtitle && (
        <p className="text-base md:text-md text-bsa-muted font-medium leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
