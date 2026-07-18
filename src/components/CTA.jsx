import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Phone } from 'lucide-react';

const CTA = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();

  const handleBookCall = () => {
    toast({
      title: "Book a Strategy Call",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  return (
    <section ref={ref} className='py-20 bg-gradient-to-r from-blue-600 to-cyan-600 relative overflow-hidden'>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.1%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')]"></div>
      
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className='text-center space-y-8'
        >
          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight'>
            Ready to elevate your brand or expand your business?
          </h2>
          
          <p className='text-xl sm:text-2xl text-blue-100 font-medium'>
            Let's unlock new opportunities together.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Button
              onClick={handleBookCall}
              size="lg"
              className='bg-white text-blue-600 hover:bg-gray-100 px-10 py-7 text-lg font-bold rounded-lg shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 group'
            >
              <Phone className='mr-3 h-6 w-6 group-hover:rotate-12 transition-transform' />
              Book a Strategy Call
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className='text-sm text-blue-100'
          >
            Join hundreds of successful businesses that trust Pinnacle X
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;