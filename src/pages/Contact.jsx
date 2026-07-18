import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Mail, Phone, MapPin, Send, Loader2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { saveSubmission } from '@/lib/storage';

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const result = await saveSubmission('contact_inquiries', formData);

    if (result.success) {
      // Check specific email status to give better feedback
      if (result.emailStatus === 'missing_api_key') {
         toast({
          title: "Message Saved (Email Not Sent)",
          description: (
            <div className="flex flex-col gap-1">
              <span>Your message was saved to the database.</span>
              <span className="text-amber-600 font-semibold flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> Warning: RESEND_API_KEY is missing.
              </span>
            </div>
          ),
          duration: 6000,
        });
      } else if (result.emailStatus === 'sent') {
        toast({
          title: "Message Sent Successfully!",
          description: "Thank you for reaching out. We've received your email and will respond within 24 hours.",
          className: "bg-green-50 border-green-200"
        });
      } else {
        // Fallback or other status
        toast({
          title: "Message Received",
          description: "Thank you for reaching out. We'll get back to you soon.",
        });
      }
      
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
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
    <div className="bg-slate-50 min-h-screen py-12">
      <Helmet>
        <title>Contact Us | Pinnacle X</title>
        <meta name="description" content="Get in touch with Pinnacle X for franchise opportunities, event management, and exhibition services." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Get in Touch</h1>
          <p className="text-lg text-gray-600">We'd love to hear from you. Let's discuss how we can work together.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 h-full">
              <h2 className="text-2xl font-semibold mb-8 text-slate-900">Contact Info</h2>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-50 p-3 rounded-lg text-blue-600">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-900">Our Location</h3>
                    <p className="text-slate-500 text-sm mt-1">
                      Pinnacle X / Global, 37-J Rafi Shamsi Rd, Block-6,<br />
                      P.E.C.H.S, Karachi, Pakistan
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-blue-50 p-3 rounded-lg text-blue-600">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-900">Phone Number</h3>
                    <p className="text-slate-500 text-sm mt-1">+92 300 8289809</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-blue-50 p-3 rounded-lg text-blue-600">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-900">Email Address</h3>
                    <p className="text-slate-500 text-sm mt-1">info@pinnaclestandart.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <h2 className="text-2xl font-semibold mb-6 text-slate-900">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input 
                      id="name" 
                      name="name" 
                      placeholder="John Doe" 
                      required 
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input 
                      id="email" 
                      name="email" 
                      type="email" 
                      placeholder="john@example.com" 
                      required 
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input 
                      id="phone" 
                      name="phone" 
                      placeholder="+92 300 1234567" 
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input 
                      id="subject" 
                      name="subject" 
                      placeholder="Inquiry about..." 
                      required 
                      value={formData.subject}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea 
                    id="message" 
                    name="message" 
                    placeholder="How can we help you?" 
                    className="h-32" 
                    required 
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      Send Message <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
        
        {/* Map Section */}
        <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-100 h-[400px] overflow-hidden">
          <iframe
            title="Pinnacle X Location"
            src="https://www.openstreetmap.org/export/embed.html?bbox=67.0580%2C24.8600%2C67.0620%2C24.8640&amp;layer=mapnik&amp;marker=24.8620%2C67.0600"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
          <div className="text-center mt-2 text-xs text-gray-500">
             <a href="https://www.openstreetmap.org/?mlat=24.8620&amp;mlon=67.0600#map=18/24.8620/67.0600" target="_blank" rel="noreferrer">View Larger Map</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;