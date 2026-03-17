import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const ShopDetails = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const details = [
    {
      icon: '📏',
      title: '104 Sq Ft',
      description: 'Perfect size for food stalls',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: '🔗',
      title: 'Mergeable Shops',
      description: 'Combine for larger space',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: '🏪',
      title: '12 Total Shops',
      description: 'Vibrant food court community',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: '⚡',
      title: 'Almost Filled',
      description: 'High demand location',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  const idealFor = [
    { icon: '🍔', name: 'Street Food Vendors' },
    { icon: '☕', name: 'Cafes & Coffee Shops' },
    { icon: '🥤', name: 'Juice & Smoothie Bars' },
    { icon: '🍕', name: 'Fast Food Outlets' },
    { icon: '🍜', name: 'Noodle & Pasta Stalls' },
    { icon: '🌮', name: 'Snack Counters' },
  ];

  return (
    <section ref={ref} className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-gold/10 border border-gold/30 rounded-full text-gold font-semibold text-sm mb-4">
            Shop Specifications
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">
            Flexible <span className="text-gradient">Shop Options</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Designed for food entrepreneurs. Choose your space, grow your business.
          </p>
        </motion.div>

        {/* Shop Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {details.map((detail, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="relative group"
            >
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full">
                {/* Icon with Gradient Background */}
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${detail.color} flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {detail.icon}
                </div>

                <h3 className="text-2xl font-bold text-primary mb-2">
                  {detail.title}
                </h3>
                <p className="text-gray-600">
                  {detail.description}
                </p>

                {/* Animated Border */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${detail.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ideal For Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-br from-primary to-gray-900 rounded-3xl p-8 md:p-12 text-white"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            Ideal For <span className="text-gradient">These Businesses</span>
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {idealFor.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center hover:bg-white/20 transition-all duration-300 border border-white/10"
              >
                <div className="text-4xl mb-2">{item.icon}</div>
                <p className="text-sm font-medium">{item.name}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="mt-10 text-center"
          >
            <p className="text-lg mb-6 text-gray-300">
              Perfect for any food business looking to establish in a high-traffic area
            </p>
            <button
              onClick={() => document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-white text-primary font-bold text-lg rounded-full hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              Get Started Today
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ShopDetails;
