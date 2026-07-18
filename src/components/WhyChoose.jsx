import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';

const WhyChoose = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const values = [
    {
      title: 'Proven Track Record',
      description: 'Over 10 years of delivering exceptional results across exhibitions, events, and franchise development with 300+ successful projects.'
    },
    {
      title: 'Industry Expertise',
      description: 'Deep market knowledge and extensive networks across Pakistan\'s business landscape, ensuring strategic insights and valuable connections.'
    },
    {
      title: 'End-to-End Solutions',
      description: 'Comprehensive services from concept to execution, providing seamless project management and ongoing support for sustained success.'
    },
    {
      title: 'Innovation-Driven Approach',
      description: 'Cutting-edge strategies and creative solutions that keep your brand ahead of the competition and maximize impact.'
    },
    {
      title: 'Client-Centric Focus',
      description: 'Tailored solutions designed around your unique business goals, with dedicated support teams ensuring your vision becomes reality.'
    }
  ];

  return (
    <section ref={ref} className='py-20 bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className='text-center space-y-4 mb-16'
        >
          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900'>
            Why Choose <span className='bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent'>Pinnacle X</span>
          </h2>
          <div className='h-1 w-24 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full'></div>
        </motion.div>

        <div className='grid md:grid-cols-2 gap-8 max-w-5xl mx-auto'>
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className='flex gap-4 group'
            >
              <div className='flex-shrink-0'>
                <div className='w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300'>
                  <CheckCircle2 className='h-6 w-6 text-white' />
                </div>
              </div>
              <div className='space-y-2'>
                <h3 className='text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-300'>
                  {value.title}
                </h3>
                <p className='text-gray-600 leading-relaxed'>
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;