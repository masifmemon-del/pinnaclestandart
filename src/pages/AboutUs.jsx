import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Globe } from 'lucide-react';

const AboutUs = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <Helmet>
        <title>About Us | Pinnacle X</title>
        <meta name="description" content="Learn about Pinnacle X's history, mission, and vision. We are Pakistan's leaders in exhibitions and franchise growth." />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
         <div className="absolute inset-0 opacity-20">
             <img alt="Abstract 3D digital illustration of a connected global network" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1643101807331-21a4a3f081d5" />
         </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Our Story & Vision
          </motion.h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Over a decade of defining excellence in events, exhibitions, and franchise consultancy.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-6">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To empower businesses by creating world-class platforms for connection and growth. We strive to bridge the gap between international brands and the Pakistani market while elevating local businesses to global standards through expert consultancy and premier events.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-cyan-100 text-cyan-600 rounded-lg flex items-center justify-center mb-6">
                <Globe className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                To be the undisputed catalyst for commercial success in the region, recognized globally for our integrity, innovation, and ability to deliver measurable results in the exhibition and franchise sectors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Achievements with Illustrations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">A Team Driven by Excellence</h2>
                <p className="text-gray-600 mb-6">Our leadership team combines decades of experience across marketing, finance, and operations.</p>
                <div className="grid grid-cols-2 gap-6">
                   {[
                     { count: "500+", label: "Clients Served" },
                     { count: "50+", label: "Industry Awards" },
                     { count: "14", label: "Years Experience" },
                     { count: "100%", label: "Project Success" },
                   ].map((stat, idx) => (
                     <div key={idx} className="bg-slate-50 p-4 rounded-lg">
                       <div className="text-2xl font-bold text-blue-600">{stat.count}</div>
                       <div className="text-sm text-slate-500">{stat.label}</div>
                     </div>
                   ))}
                </div>
              </div>
              <div className="h-[400px] flex items-center justify-center bg-slate-50 rounded-2xl overflow-hidden">
                 <img alt="3D playful illustration of a diverse team of business avatars working together" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1450504244133-da90f34e053f" />
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;