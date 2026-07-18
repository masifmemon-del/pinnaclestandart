import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className='py-20 bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className='max-w-4xl mx-auto text-center space-y-6'
        >
          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900'>
            About <span className='bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent'>Pinnacle X</span>
          </h2>
          
          <div className='h-1 w-24 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full'></div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className='text-lg sm:text-xl text-gray-700 leading-relaxed'
          >
            At Pinnacle X, our mission is to empower businesses and brands by creating world-class events, exhibitions, and franchise opportunities that drive meaningful connections and sustainable growth. We are committed to excellence, innovation, and delivering exceptional value to our clients across Pakistan and beyond.
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className='text-lg text-gray-600 leading-relaxed'
          >
            With over a decade of industry experience, we have established ourselves as trusted partners for businesses seeking to expand their reach, enhance their brand presence, and unlock new opportunities in the dynamic Pakistani market.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;