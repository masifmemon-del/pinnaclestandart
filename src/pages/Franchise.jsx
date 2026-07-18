import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Rocket, Globe, Store, Loader2, FileText, BarChart, Users, ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { saveSubmission } from '@/lib/storage';

const services = [
  "Strategic Planning",
  "Legal Framework",
  "Marketing & Sales",
  "Operations Manuals",
  "Training Programs",
  "Quality Assurance",
  "Supply Chain Management",
  "Franchise Recruitment",
  "International Expansion",
  "Brand Development",
  "Financial Modeling",
  "Site Selection"
];

const Franchise = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    website: '',
    description: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const result = await saveSubmission('brand_listing_inquiries', formData);

    if (result.success) {
      if (result.emailStatus === 'missing_api_key') {
         toast({
          title: "Request Saved (Email Not Sent)",
          description: (
            <div className="flex flex-col gap-1">
              <span>Your request was saved to the database.</span>
              <span className="text-amber-600 font-semibold flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> Warning: RESEND_API_KEY is missing.
              </span>
            </div>
          ),
          duration: 6000,
        });
      } else if (result.emailStatus === 'sent') {
        toast({
          title: "Brand Listing Request Sent!",
          description: "We are excited to help you expand! Our franchise experts have been notified via email.",
          className: "bg-green-50 border-green-200"
        });
      } else {
        toast({
          title: "Brand Listing Request Sent",
          description: "We are excited to help you expand! A franchise development expert will contact you soon.",
        });
      }

      setFormData({
        companyName: '',
        contactPerson: '',
        email: '',
        phone: '',
        website: '',
        description: ''
      });
    } else {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    }
    setIsSubmitting(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <Helmet>
        <title>Franchise Your Business | Pinnacle X</title>
        <meta name="description" content="Expand your brand globally. List your franchise with Pinnacle X and reach thousands of potential investors." />
      </Helmet>

      {/* Hero Section */}
      <div className="relative bg-slate-900 py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0">
          <img alt="Corporate boardroom strategy meeting" src="https://images.unsplash.com/photo-1700058774211-330205201734" />
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-900/50 border border-blue-500/30 text-blue-300 text-sm font-semibold mb-6 backdrop-blur-sm">
            Franchise Development Services
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Scale Your Brand <span className="text-blue-500">Globally</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
            Transform your successful business into a scalable franchise empire. We provide the end-to-end strategy, legal framework, and investor network you need to grow.
          </p>
          <div className="flex justify-center gap-4">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg" onClick={() => document.getElementById('listing-form').scrollIntoView({ behavior: 'smooth' })}>
              List Your Brand
            </Button>
          </div>
        </div>
      </div>

      {/* Comprehensive Services List */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Comprehensive Development Services</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">We don't just sell franchises; we build sustainable franchise systems. Our experts guide you through every phase of development.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
             {services.map((service, index) => (
              <div key={index} className="flex items-start space-x-4 p-6 rounded-xl bg-slate-50 border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-lg">{service}</h3>
                  <p className="text-slate-500 text-sm mt-1">Expert-led solutions tailored to your specific industry needs.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Form Section */}
      <div id="listing-form" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Side Content */}
            <div className="space-y-10">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Partner With Pinnacle X</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  Join our exclusive portfolio of brands. Whether you are an emerging concept looking for your first 10 units or an established chain targeting international markets, we have the expertise to get you there.
                </p>
                
                {/* Moved Client Logos Here */}
                <div className="mt-8">
                  <p className="text-sm font-semibold uppercase tracking-widest text-slate-500 mb-4">Brands We've Scaled</p>
                  <div className="grid grid-cols-3 gap-6 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                    <img alt="Brand Logo 1" className="h-10 w-auto object-contain" src="https://images.unsplash.com/photo-1518841252147-00cc0a43dcaf" />
                    <img alt="Brand Logo 2" className="h-10 w-auto object-contain" src="https://images.unsplash.com/photo-1684771202556-3ee51aedc68e" />
                    <img alt="Brand Logo 3" className="h-10 w-auto object-contain" src="https://images.unsplash.com/photo-1614312385003-dcea7b8b6ab6" />
                    <img alt="Brand Logo 4" className="h-10 w-auto object-contain" src="https://images.unsplash.com/photo-1683835444337-d81bb4ce325b" />
                    <img alt="Brand Logo 5" className="h-10 w-auto object-contain" src="https://images.unsplash.com/photo-1579765939576-75c26af73cf8" />
                    <img alt="Brand Logo 6" className="h-10 w-auto object-contain" src="https://images.unsplash.com/photo-1649015931204-15a3c789e6ea" />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-green-100 p-2 rounded-full">
                    <Globe className="w-5 h-5 text-green-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Global Investor Network</h3>
                    <p className="text-gray-600 text-sm">Access investors in MENA, Southeast Asia, and North America.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-blue-100 p-2 rounded-full">
                    <Users className="w-5 h-5 text-blue-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Pre-Screened Candidates</h3>
                    <p className="text-gray-600 text-sm">We filter leads so you only talk to serious, capitalized prospects.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-orange-100 p-2 rounded-full">
                    <Store className="w-5 h-5 text-orange-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Turnkey Solutions</h3>
                    <p className="text-gray-600 text-sm">From site selection to grand opening support.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side Form */}
            <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 lg:p-10 relative">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-t-2xl"></div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">List Your Brand</h3>
              <p className="text-gray-500 mb-8">Submit your details to schedule a franchise feasibility assessment.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company / Brand Name</Label>
                  <Input id="companyName" name="companyName" required value={formData.companyName} onChange={handleChange} placeholder="e.g. Burger King" className="bg-slate-50" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactPerson">Contact Person</Label>
                    <Input id="contactPerson" name="contactPerson" required value={formData.contactPerson} onChange={handleChange} placeholder="Your Name" className="bg-slate-50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" name="phone" required value={formData.phone} onChange={handleChange} placeholder="+92..." className="bg-slate-50" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} placeholder="franchise@yourbrand.com" className="bg-slate-50" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="website">Website (Optional)</Label>
                  <Input id="website" name="website" value={formData.website} onChange={handleChange} placeholder="www.yourbrand.com" className="bg-slate-50" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Business Model & Goals</Label>
                  <Textarea 
                    id="description" 
                    name="description" 
                    required 
                    value={formData.description} 
                    onChange={handleChange} 
                    placeholder="Briefly describe your business model, number of current units, and expansion goals..."
                    className="h-28 bg-slate-50"
                  />
                </div>

                <Button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white h-12 text-lg mt-2" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Submitting...
                    </>
                  ) : (
                    <span className="flex items-center justify-center">Submit Brand for Review <ArrowRight className="ml-2 h-5 w-5" /></span>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Franchise;