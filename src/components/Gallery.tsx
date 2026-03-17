import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import foodCourtImage from '../assets/food-court.jpg';

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // Placeholder images - replace with actual images
  const images = [
    { src: foodCourtImage, alt: 'AURAA Food Court Main View', title: 'Main Entrance' },
    { src: foodCourtImage, alt: 'Shop Interior', title: 'Shop Space' },
    { src: foodCourtImage, alt: 'Dining Area', title: 'Dining Area' },
    { src: foodCourtImage, alt: 'Parking Facility', title: 'Parking' },
    { src: foodCourtImage, alt: 'Security Setup', title: 'Security' },
    { src: foodCourtImage, alt: 'Common Area', title: 'Common Area' },
  ];

  return (
    <section ref={ref} className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-gold/10 border border-gold/30 rounded-full text-gold font-semibold text-sm mb-4">
            Visual Tour
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">
            See It <span className="text-gradient">Yourself</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Take a virtual tour of AURAA Food Court and imagine your business thriving here.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 aspect-[4/3]"
            >
              {/* Image Container */}
              <div className="relative w-full h-full overflow-hidden bg-gray-200">
                <motion.img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  loading="lazy"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Title */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white font-bold text-xl">{image.title}</h3>
                </div>
              </div>

              {/* Border Animation */}
              <div className="absolute inset-0 border-2 border-accent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-gray-600 mb-6">
            Want to see more? Schedule a visit to experience AURAA Food Court in person.
          </p>
          <button
            onClick={() => document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-to-r from-accent to-gold text-white font-bold text-lg rounded-full hover:scale-105 hover:shadow-xl transition-all duration-300"
          >
            Schedule a Visit
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
