import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Building2, Users, Trophy, ArrowRight } from 'lucide-react';

const Divisions = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const navigate = useNavigate();

  const divisions = [
    {
      icon: Building2,
      title: 'Exhibition & Event Services',
      description: 'We design and execute impactful exhibitions and events that create memorable experiences, foster business connections, and elevate brand visibility.',
      features: ['Trade Shows', 'Corporate Events', 'Product Launches', 'Brand Activations'],
      path: '/exhibitions'
    },
    {
      icon: Users,
      title: 'Franchise Services',
      description: 'Our comprehensive franchise development and support services help businesses scale successfully while connecting investors with profitable franchise opportunities.',
      features: ['Franchise Development', 'Investor Matching', 'Operational Support', 'Market Expansion'],
      path: '/franchise'
    },
    {
      icon: Trophy,
      title: 'Flagship Events',
      description: 'We create and manage premier industry events that set benchmarks for excellence, bringing together key stakeholders and driving industry growth.',
      features: ['Industry Summits', 'Award Ceremonies', 'Networking Forums', 'Annual Conferences'],
      path: '/events'
    }
  ];

  const handleLearnMore = (path) => {
    navigate(path);
  };

  return (
    <section id="divisions" ref={ref} className='py-20 bg-gradient-to-br from-slate-50 to-gray-100'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className='text-center space-y-4 mb-16'
        >
          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900'>
            Our <span className='bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent'>Divisions</span>
          </h2>
          <div className='h-1 w-24 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full'></div>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            Comprehensive solutions across multiple business verticals
          </p>
        </motion.div>

        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {divisions.map((division, index) => {
            const Icon = division.icon;
            return (
              <motion.div
                key={division.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className='bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group flex flex-col'
              >
                <div className='p-8 space-y-6 flex-grow'>
                  <div className='w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300'>
                    <Icon className='h-8 w-8 text-white' />
                  </div>
                  
                  <div className='space-y-3'>
                    <h3 className='text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-300'>
                      {division.title}
                    </h3>
                    <p className='text-gray-600 leading-relaxed'>
                      {division.description}
                    </p>
                  </div>

                  <ul className='space-y-2'>
                    {division.features.map((feature) => (
                      <li key={feature} className='flex items-center text-sm text-gray-700'>
                        <div className='w-1.5 h-1.5 bg-blue-600 rounded-full mr-2'></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="p-8 pt-0 mt-auto">
                  <Button
                    onClick={() => handleLearnMore(division.path)}
                    variant="ghost"
                    className='w-full text-blue-600 hover:text-blue-700 hover:bg-blue-50 group/btn transition-all duration-300'
                  >
                    Learn More
                    <ArrowRight className='ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform' />
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Divisions;