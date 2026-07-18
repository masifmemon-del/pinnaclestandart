import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';
import Home from '@/pages/Home';
import Franchise from '@/pages/Franchise';
import FlagshipEvents from '@/pages/FlagshipEvents';
import Exhibitions from '@/pages/Exhibitions';
import AboutUs from '@/pages/AboutUs';
import BuyFranchise from '@/pages/BuyFranchise';
import Blogs from '@/pages/Blogs';
import Contact from '@/pages/Contact';
import CaseStudies from '@/pages/CaseStudies';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsOfService from '@/pages/TermsOfService';
import ScrollToTop from '@/components/ScrollToTop';
import { MessageCircle } from 'lucide-react';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Helmet>
        <title>Pinnacle X - Crafting Experiences. Connecting Opportunities. Powering Business Growth.</title>
        <meta name="description" content="Pinnacle X is Pakistan's leading force in events, exhibitions, and franchise development. We deliver exceptional business solutions and growth opportunities." />
      </Helmet>
      <div className='min-h-screen bg-slate-50 flex flex-col relative'>
        <Navigation />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/events" element={<FlagshipEvents />} />
            <Route path="/exhibitions" element={<Exhibitions />} />
            <Route path="/franchise" element={<Franchise />} />
            <Route path="/buy-franchise" element={<BuyFranchise />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
          </Routes>
        </main>
        <Footer />
        <Toaster />
        
        {/* WhatsApp Floating Button */}
        <a 
          href="https://wa.me/923008289809" 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all hover:scale-110 flex items-center justify-center"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-8 h-8" />
        </a>
      </div>
    </Router>
  );
}

export default App;