import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { ArrowRight, Calendar } from 'lucide-react';
const Hero = () => {
  const {
    toast
  } = useToast();
  const handleExploreDivisions = () => {
    document.getElementById('divisions')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  const handleBookConsultation = () => {
    toast({
      title: "Book a Consultation",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };
  return <section className='relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden'>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')]"></div>
      
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 relative z-10'>
        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }} className='space-y-8'>
            <div className='space-y-4'>
              <motion.h1 initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.8,
              delay: 0.2
            }} className='text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight'>
                Crafting Experiences.
                <span className='block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent'>
                  Connecting Opportunities.
                </span>
                <span className='block'>
                  Powering Business Growth.
                </span>
              </motion.h1>
              
              <motion.p initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.8,
              delay: 0.4
            }} className='text-lg sm:text-xl text-gray-300 max-w-2xl'>Pinnacle X is a global force in events, exhibitions, and franchise development, delivering exceptional business solutions and growth opportunities.</motion.p>
            </div>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.8,
            delay: 0.6
          }} className='flex flex-col sm:flex-row gap-4'>
              <Button onClick={handleExploreDivisions} size="lg" className='bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group'>
                Explore Our Divisions
                <ArrowRight className='ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform' />
              </Button>
              
              <Button onClick={handleBookConsultation} size="lg" variant="outline" className='bg-transparent border-2 border-white text-white hover:bg-white hover:text-slate-900 px-8 py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group'>
                <Calendar className='mr-2 h-5 w-5' />
                Book a Consultation
              </Button>
            </motion.div>
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          x: 30
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.4
        }} className='relative lg:block hidden'>
            <div className='relative'>
              <img alt="Professional business event with networking" className="rounded-2xl shadow-2xl" src="https://images.unsplash.com/photo-1549045345-058277380fc3" />
              <div className='absolute -bottom-6 -left-6 w-72 h-72 bg-blue-500 rounded-full blur-3xl opacity-20'></div>
              <div className='absolute -top-6 -right-6 w-72 h-72 bg-cyan-500 rounded-full blur-3xl opacity-20'></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default Hero;