import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Calendar, Mic2, Globe, Users, Megaphone, Loader2, AlertTriangle } from 'lucide-react';
import { saveSubmission } from '@/lib/storage';

const FlagshipEvents = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', type: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const result = await saveSubmission('flagship_event_registration', form);

    if (result.success) {
      if (result.emailStatus === 'missing_api_key') {
         toast({
          title: "Registration Saved (Email Not Sent)",
          description: (
            <div className="flex flex-col gap-1">
              <span>Your registration was saved to the database.</span>
              <span className="text-amber-600 font-semibold flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> Warning: RESEND_API_KEY is missing.
              </span>
            </div>
          ),
          duration: 6000,
        });
      } else if (result.emailStatus === 'sent') {
        toast({
          title: "Registration Successful!",
          description: "We've received your interest and sent the details to our team via email.",
          className: "bg-green-50 border-green-200"
        });
      } else {
        toast({
          title: "Registration Received",
          description: "Thank you for registering your interest! We'll be in touch soon.",
        });
      }

      setForm({ name: '', email: '', type: '' });
    } else {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again later.",
        variant: "destructive"
      });
    }
    setIsSubmitting(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <Helmet>
        <title>Flagship Events | Pinnacle X</title>
        <meta name="description" content="Discover Pakistan's premier trade shows and conferences: Pakistan Franchise Expo, PREDAXIS, and Ex-Mark Conference." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-indigo-950 text-white py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img alt="Audience at a large business summit" className="w-full h-full object-cover opacity-20" src="https://images.unsplash.com/photo-1575029645377-046ad56539ee" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-indigo-950"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 tracking-tight">
              Signature <span className="text-indigo-400">Events</span>
            </h1>
            <p className="text-xl text-indigo-200 mb-10 max-w-3xl mx-auto">
              Connecting industries, fostering innovation, and driving growth through our world-class platforms.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Event 1: Pakistan Franchise Expo */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-2 text-indigo-600 font-semibold mb-2">
                <Globe className="w-5 h-5" />
                <span>Annual Trade Show</span>
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Pakistan Franchise Expo</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                The premier gathering for the franchise industry, bringing together over 200 brands and 15,000 investors. The ultimate launchpad for international brands entering the Pakistani market.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-indigo-600 mt-1" />
                  <div>
                    <span className="block font-bold text-slate-900">October 2024</span>
                    <span className="text-sm text-gray-500">Expo Center, Karachi</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-indigo-600 mt-1" />
                  <div>
                    <span className="block font-bold text-slate-900">15,000+ Visitors</span>
                    <span className="text-sm text-gray-500">B2B Professionals</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <img alt="Busy franchise expo floor" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1687198795431-4d28e9ba9b22" />
            </div>
          </div>
        </div>
      </section>

      {/* Event 2: PREDAXIS */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="h-[400px] rounded-2xl overflow-hidden shadow-xl">
               <img alt="Media and communications event with digital screens" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-teal-600 font-semibold mb-2">
                <Megaphone className="w-5 h-5" />
                <span>PR, Media & Digital Activation</span>
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-4">PREDAXIS</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Pakistan's premier gathering for the Public Relations, Event Management, Digital Media, and Brand Activation industries. Hosted by the <strong>PREDA Association</strong>, this summit explores the future of integrated communications, showcasing cutting-edge strategies in reputation management, experiential marketing, and digital influence.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-teal-600 mt-1" />
                  <div>
                    <span className="block font-bold text-slate-900">January 2025</span>
                    <span className="text-sm text-gray-500">Expo Center, Lahore</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-teal-600 mt-1" />
                  <div>
                    <span className="block font-bold text-slate-900">Media Leaders</span>
                    <span className="text-sm text-gray-500">& Brand Strategists</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event 3: Ex-Mark Conference */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-2 text-purple-600 font-semibold mb-2">
                <Mic2 className="w-5 h-5" />
                <span>Thought Leadership Summit</span>
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Ex-Mark Conference</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                The Experiential Marketing Conference (Ex-Mark) is a summit for marketing professionals, brand managers, and creative agencies exploring the latest trends in brand activation and experiential engagement.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-purple-600 mt-1" />
                  <div>
                    <span className="block font-bold text-slate-900">November 2024</span>
                    <span className="text-sm text-gray-500">PC Hotel, Lahore</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-purple-600 mt-1" />
                  <div>
                    <span className="block font-bold text-slate-900">500+ Delegates</span>
                    <span className="text-sm text-gray-500">C-Level Executives</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 h-[400px] rounded-2xl overflow-hidden shadow-xl">
               <img alt="Keynote speaker at marketing conference" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1607207355078-b66a28c30db2" />
            </div>
          </div>
        </div>
      </section>

      {/* General Event Registration Form */}
      <section className="py-20 bg-indigo-900 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Register Your Interest</h2>
          <p className="text-indigo-200 mb-8">Be the first to know when registration opens for our upcoming events.</p>
          
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg text-left">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-slate-700 text-sm font-medium mb-1">Full Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900"
                  value={form.name}
                  onChange={(e) => setForm({...form, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-slate-700 text-sm font-medium mb-1">Email Address</label>
                <input 
                  type="email" 
                  required
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900"
                  value={form.email}
                  onChange={(e) => setForm({...form, email: e.target.value})}
                />
              </div>
            </div>
            <div className="mb-6">
               <label className="block text-slate-700 text-sm font-medium mb-1">I am interested in:</label>
               <select 
                 className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900"
                 value={form.type}
                 onChange={(e) => setForm({...form, type: e.target.value})}
               >
                 <option value="">Select Interest</option>
                 <option value="visiting">Visiting</option>
                 <option value="exhibiting">Exhibiting</option>
                 <option value="speaking">Speaking</option>
                 <option value="sponsoring">Sponsoring</option>
               </select>
            </div>
            <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...
                </>
              ) : (
                "Stay Updated"
              )}
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default FlagshipEvents;