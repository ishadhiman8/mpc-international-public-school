export const fadeIn = (direction = 'up', delay = 0) => {
  return {
    hidden: {
      y: direction === 'up' ? 30 : direction === 'down' ? -30 : 0,
      x: direction === 'left' ? 30 : direction === 'right' ? -30 : 0,
      opacity: 0
    },
    show: {
      y: 0,
      x: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 100,
        delay: delay,
        duration: 0.6
      }
    }
  };
};

export const staggerContainer = (staggerChildren = 0.15, delayChildren = 0) => {
  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren,
        delayChildren
      }
    }
  };
};

export const zoomIn = (delay = 0, duration = 0.5) => {
  return {
    hidden: {
      scale: 0.9,
      opacity: 0
    },
    show: {
      scale: 1,
      opacity: 1,
      transition: {
        type: 'tween',
        ease: 'easeOut',
        delay,
        duration
      }
    }
  };
};

export const cardHover = {
  hover: {
    y: -8,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 20
    }
  }
};
