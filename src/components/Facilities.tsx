import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Facilities = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const facilities = [
    {
      icon: '💧',
      title: 'Water Facility',
      description: '24/7 clean water supply for all your business needs',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: '🅿️',
      title: 'Parking Space',
      description: 'Ample parking for customers and delivery vehicles',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: '📹',
      title: 'Security Cameras',
      description: 'Complete CCTV coverage for safety and security',
      gradient: 'from-red-500 to-orange-500',
    },
    {
      icon: '👮',
      title: 'Watchman Service',
      description: 'Professional security personnel on-site 24/7',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: '🍽️',
      title: 'Common Dining Area',
      description: 'Spacious seating area for customers to enjoy meals',
      gradient: 'from-yellow-500 to-orange-500',
    },
    {
      icon: '🚻',
      title: 'Toilet Facilities',
      description: 'Clean and well-maintained restrooms for customers',
      gradient: 'from-indigo-500 to-purple-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section ref={ref} className="py-20 md:py-32 bg-gradient-to-b from-background to-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-gold rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-accent/10 border border-accent/30 rounded-full text-accent font-semibold text-sm mb-4">
            Premium Amenities
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">
            World-Class <span className="text-gradient">Facilities</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to run a successful food business, all in one place.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {facilities.map((facility, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                scale: 1.05,
                y: -10,
                transition: { duration: 0.3 },
              }}
              className="group relative"
            >
              <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden h-full">
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${facility.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

                {/* Icon Container */}
                <div className="relative z-10">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${facility.gradient} flex items-center justify-center text-4xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                    {facility.icon}
                  </div>

                  <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                    {facility.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {facility.description}
                  </p>
                </div>

                {/* Animated Border */}
                <div className={`absolute inset-0 rounded-3xl border-2 bg-gradient-to-br ${facility.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />

                {/* Corner Accent */}
                <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className={`absolute top-0 right-0 w-full h-full bg-gradient-to-br ${facility.gradient} rounded-bl-full opacity-10`} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-primary to-gray-900 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              ✨ All Facilities Included in Your Rent
            </h3>
            <p className="text-lg text-gray-300 mb-6 max-w-2xl mx-auto">
              No hidden costs. No extra charges. Everything you see is part of your package.
            </p>
            <button
              onClick={() => document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-gradient-to-r from-accent to-gold text-white font-bold text-lg rounded-full hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              Inquire About Pricing
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Facilities;
