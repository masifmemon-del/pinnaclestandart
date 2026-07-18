import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { TrendingUp, Users, HeartHandshake as Handshake, Award, Calendar } from 'lucide-react';

const Impact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    {
      icon: Calendar,
      number: '300+',
      label: 'Events Delivered',
      color: 'from-blue-600 to-cyan-600'
    },
    {
      icon: Users,
      number: '200+',
      label: 'Franchise Investors Supported',
      color: 'from-cyan-600 to-teal-600'
    },
    {
      icon: Handshake,
      number: '50+',
      label: 'Major Brand Collaborations',
      color: 'from-teal-600 to-blue-600'
    },
    {
      icon: Award,
      number: '3',
      label: 'National Flagship Platforms',
      color: 'from-blue-600 to-indigo-600'
    },
    {
      icon: TrendingUp,
      number: '10+',
      label: 'Years Industry Experience',
      color: 'from-indigo-600 to-blue-600'
    }
  ];

  return (
    <section ref={ref} className='py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white relative overflow-hidden'>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')]"></div>
      
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className='text-center space-y-4 mb-16'
        >
          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold'>
            Our <span className='bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent'>Impact</span>
          </h2>
          <div className='h-1 w-24 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full'></div>
          <p className='text-lg text-gray-300 max-w-2xl mx-auto'>
            Measurable results that speak to our commitment to excellence
          </p>
        </motion.div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6'>
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className='bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:bg-white/20 transition-all duration-300 group'
              >
                <div className='space-y-4 text-center'>
                  <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className='h-7 w-7 text-white' />
                  </div>
                  <div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                      className='text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent'
                    >
                      {stat.number}
                    </motion.div>
                    <p className='text-sm text-gray-300 mt-2 font-medium'>
                      {stat.label}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Impact;