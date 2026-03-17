import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Opportunity = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const opportunities = [
    {
      icon: '🏢',
      title: 'Opposite Tidel Park',
      description: 'Located right across from the growing IT hub with thousands of employees',
      highlight: 'Prime Location',
    },
    {
      icon: '🎓',
      title: '3 Colleges Nearby',
      description: 'Within 3 km radius - constant flow of students and young professionals',
      highlight: 'High Demand',
    },
    {
      icon: '👥',
      title: '80-90 Daily Footfall',
      description: 'Regular customers ensuring consistent business throughout the day',
      highlight: 'Proven Traffic',
    },
    {
      icon: '💰',
      title: 'Affordable & Negotiable',
      description: 'Competitive pricing with flexible payment terms for serious entrepreneurs',
      highlight: 'Best Value',
    },
  ];

  return (
    <section ref={ref} className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #FF7A00 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-accent/10 border border-accent/30 rounded-full text-accent font-semibold text-sm mb-4">
            Why AURAA?
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">
            A Golden <span className="text-gradient">Opportunity</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Strategic location meets unbeatable value. Your food business deserves the best start.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {opportunities.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.03, y: -5 }}
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              {/* Highlight Badge */}
              <div className="absolute -top-3 -right-3 bg-gradient-to-r from-accent to-gold text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                {item.highlight}
              </div>

              {/* Icon */}
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>

              {/* Content */}
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                {item.description}
              </p>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 rounded-3xl border-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-accent/10 to-gold/10 rounded-3xl p-8 md:p-12 border border-accent/20">
            <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4">
              🔥 Only <span className="text-gradient">few Shops</span> Remaining!
            </h3>
            <p className="text-gray-600 text-lg mb-6">
              Don't miss this limited opportunity. Secure your spot today!
            </p>
            <button
              onClick={() => document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-gradient-to-r from-accent to-gold text-white font-bold text-lg rounded-full hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              Reserve Your Shop Now →
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Opportunity;
