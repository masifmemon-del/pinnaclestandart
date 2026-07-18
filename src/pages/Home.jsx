import React from 'react';
import { Helmet } from 'react-helmet';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Divisions from '@/components/Divisions';
import Impact from '@/components/Impact';
import WhyChoose from '@/components/WhyChoose';
import CTA from '@/components/CTA';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <Helmet>
        <title>Pinnacle X - Crafting Experiences. Connecting Opportunities.</title>
        <meta name="description" content="Pinnacle X is Pakistan's leading force in events, exhibitions, and franchise development. We deliver exceptional business solutions and growth opportunities." />
      </Helmet>
      
      <Hero />
      <About />
      <Divisions />
      <Impact />
      <WhyChoose />
      <CTA />
    </div>
  );
};

export default Home;