import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = () => {
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
      transition={{ duration: 0.3 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <motion.button
        onClick={scrollToForm}
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: 'loop',
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="group relative px-6 py-4 bg-gradient-to-r from-accent to-gold text-white font-bold text-base md:text-lg rounded-full shadow-2xl hover:shadow-accent/50 transition-all duration-300 flex items-center gap-2"
      >
        {/* Pulse Animation */}
        <span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-20" />
        
        {/* Button Content */}
        <span className="relative z-10 flex items-center gap-2">
          <span className="hidden sm:inline">Book Your Shop</span>
          <span className="sm:hidden">Book Now</span>
          <svg
            className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </span>

        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-gold to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
      </motion.button>
    </motion.div>
  );
};

export default StickyCTA;
