import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Globe, Users, Hammer, Hotel, Plane, Music, Loader2, AlertTriangle } from 'lucide-react';
import { saveSubmission } from '@/lib/storage';

const Exhibitions = () => {
  const { toast } = useToast();
  
  // State for Customer Form
  const [isCustomerSubmitting, setIsCustomerSubmitting] = useState(false);
  const [customerForm, setCustomerForm] = useState({ name: '', email: '', interest: '' });

  // State for Provider Form
  const [isProviderSubmitting, setIsProviderSubmitting] = useState(false);
  const [providerForm, setProviderForm] = useState({ company: '', email: '', service: '' });

  const handleCustomerSubmit = async (e) => {
    e.preventDefault();
    setIsCustomerSubmitting(true);
    
    const result = await saveSubmission('exhibition_customer_inquiry', customerForm);
    
    if (result.success) {
      if (result.emailStatus === 'missing_api_key') {
         toast({
          title: "Inquiry Saved (Email Not Sent)",
          description: (
            <div className="flex flex-col gap-1">
              <span>Your inquiry was saved to the database.</span>
              <span className="text-amber-600 font-semibold flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> Warning: RESEND_API_KEY is missing.
              </span>
            </div>
          ),
          duration: 6000,
        });
      } else if (result.emailStatus === 'sent') {
        toast({
          title: "Inquiry Sent Successfully!",
          description: "We have received your request and notified our team via email.",
          className: "bg-green-50 border-green-200"
        });
      } else {
        toast({
          title: "Inquiry Received",
          description: "We have received your request and will contact you shortly.",
        });
      }

      setCustomerForm({ name: '', email: '', interest: '' });
    } else {
      toast({
        title: "Error",
        description: "Could not submit inquiry. Please try again later.",
        variant: "destructive"
      });
    }
    setIsCustomerSubmitting(false);
  };

  const handleProviderSubmit = async (e) => {
    e.preventDefault();
    setIsProviderSubmitting(true);

    const result = await saveSubmission('exhibition_vendor_application', providerForm);

    if (result.success) {
      if (result.emailStatus === 'missing_api_key') {
         toast({
          title: "Application Saved (Email Not Sent)",
          description: (
            <div className="flex flex-col gap-1">
              <span>Your application was saved to the database.</span>
              <span className="text-amber-600 font-semibold flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> Warning: RESEND_API_KEY is missing.
              </span>
            </div>
          ),
          duration: 6000,
        });
      } else if (result.emailStatus === 'sent') {
        toast({
          title: "Application Sent Successfully!",
          description: "Thank you for joining our vendor network. We have received your details via email.",
          className: "bg-green-50 border-green-200"
        });
      } else {
        toast({
          title: "Application Sent",
          description: "Thank you for your interest in joining our vendor network.",
        });
      }

      setProviderForm({ company: '', email: '', service: '' });
    } else {
      toast({
        title: "Error",
        description: "Could not submit application. Please try again later.",
        variant: "destructive"
      });
    }
    setIsProviderSubmitting(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <Helmet>
        <title>Exhibitions & Events Services | Pinnacle X</title>
        <meta name="description" content="Comprehensive exhibition and event services: Stalls, Fabrication, HR, and Logistics. Contact asif@pinnaclestandart.com" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img alt="Event production team backstage silhouette" src="https://images.unsplash.com/photo-1693328394659-e0782c606d25" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Seamless Execution. <span className="text-blue-500">Exceptional Results.</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              We provide the infrastructure and manpower to make your event a success, from international stalls to on-ground fabrication.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Our Event Services</h2>
            <p className="mt-4 text-gray-600">End-to-end solutions for organizers and exhibitors.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Int'l Selling Stalls", icon: Globe, desc: "Premium stall spaces designed for international vendors to showcase products effectively." },
              { title: "Fabrication Support", icon: Hammer, desc: "Custom booth design and construction services using high-quality materials." },
              { title: "HR Support", icon: Users, desc: "Professional ushers, brand ambassadors, and on-site staff management." },
              { title: "Travel & Accommodation", icon: Plane, desc: "Complete logistics handling including visa assistance, flights, and hotel bookings." },
              { title: "Hospitality", icon: Hotel, desc: "VIP catering, lounge management, and protocol services for distinguished guests." },
              { title: "Side Events", icon: Music, desc: "Networking galas, award nights, and cultural excursions for delegates." },
            ].map((service, idx) => (
              <div key={idx} className="bg-slate-50 p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
                <service.icon className="w-10 h-10 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logo Table */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Our Trusted Clients</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            <img alt="Client Logo 1" className="h-12 w-auto object-contain" src="https://images.unsplash.com/photo-1620134376420-84b14f738efa" />
            <img alt="Client Logo 2" className="h-12 w-auto object-contain" src="https://images.unsplash.com/photo-1646939222913-1cba94051fe3" />
            <img alt="Client Logo 3" className="h-12 w-auto object-contain" src="https://images.unsplash.com/photo-1694208590719-96139a8f2a32" />
            <img alt="Client Logo 4" className="h-12 w-auto object-contain" src="https://images.unsplash.com/photo-1585065799297-ce07d1855c01" />
            <img alt="Client Logo 5" className="h-12 w-auto object-contain" src="https://images.unsplash.com/photo-1618487113651-a8604c0fd3c7" />
            <img alt="Client Logo 6" className="h-12 w-auto object-contain" src="https://images.unsplash.com/photo-1585065799297-ce07d1855c01" />
          </div>
        </div>
      </section>

      {/* Dual Inquiry Forms */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Customer Form */}
            <div className="bg-blue-900/40 p-8 rounded-2xl border border-blue-500/30">
              <h3 className="text-2xl font-bold mb-2">Hire Us for Your Event</h3>
              <p className="text-blue-200 mb-6 text-sm">Looking for event management or fabrication services?</p>
              <form onSubmit={handleCustomerSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input 
                    required 
                    type="text" 
                    className="w-full px-4 py-2 rounded bg-slate-800 border border-slate-600 focus:border-blue-400 outline-none"
                    value={customerForm.name}
                    onChange={(e) => setCustomerForm({...customerForm, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input 
                    required 
                    type="email" 
                    className="w-full px-4 py-2 rounded bg-slate-800 border border-slate-600 focus:border-blue-400 outline-none"
                    value={customerForm.email}
                    onChange={(e) => setCustomerForm({...customerForm, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Service Needed</label>
                  <select 
                    className="w-full px-4 py-2 rounded bg-slate-800 border border-slate-600 focus:border-blue-400 outline-none"
                    value={customerForm.interest}
                    onChange={(e) => setCustomerForm({...customerForm, interest: e.target.value})}
                  >
                    <option value="">Select Option</option>
                    <option value="fabrication">Fabrication / Build</option>
                    <option value="management">Full Event Management</option>
                    <option value="manpower">HR / Manpower</option>
                    <option value="logistics">Travel & Logistics</option>
                  </select>
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white" disabled={isCustomerSubmitting}>
                  {isCustomerSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
                    </>
                  ) : (
                    "Submit Inquiry"
                  )}
                </Button>
              </form>
            </div>

            {/* Service Provider Form */}
            <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-600/30">
              <h3 className="text-2xl font-bold mb-2">Join Our Vendor Network</h3>
              <p className="text-slate-400 mb-6 text-sm">Are you a supplier or service provider? Work with us.</p>
              <form onSubmit={handleProviderSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Company Name</label>
                  <input 
                    required 
                    type="text" 
                    className="w-full px-4 py-2 rounded bg-slate-900 border border-slate-700 focus:border-slate-400 outline-none"
                    value={providerForm.company}
                    onChange={(e) => setProviderForm({...providerForm, company: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input 
                    required 
                    type="email" 
                    className="w-full px-4 py-2 rounded bg-slate-900 border border-slate-700 focus:border-slate-400 outline-none"
                    value={providerForm.email}
                    onChange={(e) => setProviderForm({...providerForm, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Service Offered</label>
                  <select 
                    className="w-full px-4 py-2 rounded bg-slate-900 border border-slate-700 focus:border-slate-400 outline-none"
                    value={providerForm.service}
                    onChange={(e) => setProviderForm({...providerForm, service: e.target.value})}
                  >
                    <option value="">Select Service</option>
                    <option value="fabrication">Fabrication</option>
                    <option value="printing">Printing</option>
                    <option value="av">Audio/Visual</option>
                    <option value="transport">Transport</option>
                  </select>
                </div>
                <Button type="submit" className="w-full bg-slate-600 hover:bg-slate-700 text-white" disabled={isProviderSubmitting}>
                  {isProviderSubmitting ? (
                     <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
                    </>
                  ) : (
                    "Join Vendor Network"
                  )}
                </Button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Exhibitions;