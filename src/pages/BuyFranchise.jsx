import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Briefcase, DollarSign, MapPin, Loader2, Search, TrendingUp, ShieldCheck, Users, AlertTriangle, UserPlus, Upload, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger 
} from '@/components/ui/dialog';
import { saveSubmission } from '@/lib/storage';
import { supabase } from '@/lib/customSupabaseClient';

const regionalHeads = [
  { name: 'Kamran Khan', region: 'North Region' },
  { name: 'Adnan Ahmed', region: 'Central Region' },
  { name: 'Imran Ali', region: 'South Region' },
  { name: 'Sara Khan', region: 'West Region' },
  { name: 'Zain Malik', region: 'East Region' },
];

const BuyFranchise = () => {
  const { toast } = useToast();
  
  // State for Franchise Inquiry Form
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    investmentRange: '',
    preferredIndustry: '',
    message: ''
  });

  // State for Regional Head Application Form
  const [isRegionalOpen, setIsRegionalOpen] = useState(false);
  const [isRegionalSubmitting, setIsRegionalSubmitting] = useState(false);
  const [regionalForm, setRegionalForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    linkedin: '',
    experience: ''
  });
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Handlers for Franchise Inquiry
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const result = await saveSubmission('franchise_buyer_inquiries', formData);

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
          title: "Application Received!",
          description: "Our franchise consultants have been notified via email and will review your profile shortly.",
          className: "bg-green-50 border-green-200"
        });
      } else {
        toast({
          title: "Application Received",
          description: "Our franchise consultants will review your profile and contact you shortly.",
        });
      }

      setFormData({
        fullName: '',
        email: '',
        phone: '',
        city: '',
        investmentRange: '',
        preferredIndustry: '',
        message: ''
      });
    } else {
      toast({
        title: "Error",
        description: "There was a problem submitting your form. Please try again.",
        variant: "destructive"
      });
    }
    setIsSubmitting(false);
  };

  // Handlers for Regional Head Application
  const handleRegionalChange = (e) => {
    const { name, value } = e.target;
    setRegionalForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file size (e.g., max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload a file smaller than 5MB.",
        variant: "destructive"
      });
      return;
    }

    setUploadedFile({ file, name: file.name, loading: true });
    
    // Simulate upload progress or real upload logic here
    // For this example, we'll store the file object in state and upload it during form submission
    // or just pass the metadata if backend handles storage separately.
    // Here we will upload to Supabase Storage if a bucket exists, otherwise just pretend.
    
    // Since we can't guarantee storage bucket existence/policies in this strict environment without setup:
    // We will just store it in state to be 'sent' with the form data payload.
    // Ideally, you'd upload to Supabase Storage here.
    
    setUploadedFile({ file, name: file.name, loading: false });
  };

  const removeFile = () => {
    setUploadedFile(null);
  };

  const handleRegionalSubmit = async (e) => {
    e.preventDefault();
    setIsRegionalSubmitting(true);

    let fileUrl = null;

    // OPTIONAL: Attempt to upload file to Supabase Storage 'uploads' bucket if it exists
    if (uploadedFile?.file) {
      try {
        const fileExt = uploadedFile.file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `resumes/${fileName}`;
        
        // This assumes a public bucket named 'uploads' exists. 
        // If not, we'll just skip the actual upload and save metadata.
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('uploads')
          .upload(filePath, uploadedFile.file);

        if (!uploadError && uploadData) {
           const { data: publicUrlData } = supabase.storage.from('uploads').getPublicUrl(filePath);
           fileUrl = publicUrlData.publicUrl;
        }
      } catch (err) {
        console.warn("Storage upload failed (bucket might be missing), continuing with form submission.", err);
      }
    }

    const submissionPayload = {
      ...regionalForm,
      fileName: uploadedFile?.name || 'No file uploaded',
      fileUrl: fileUrl || 'Storage not configured or upload failed'
    };

    const result = await saveSubmission('regional_head_application', submissionPayload);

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
          title: "Application Submitted Successfully!",
          description: "We have received your details. Our HR team will contact you if your profile matches our requirements.",
          className: "bg-green-50 border-green-200"
        });
      } else {
        toast({
          title: "Application Submitted",
          description: "We have received your application. Thank you for your interest!",
        });
      }

      setRegionalForm({
        name: '',
        email: '',
        phone: '',
        city: '',
        linkedin: '',
        experience: ''
      });
      setUploadedFile(null);
      setIsRegionalOpen(false); // Close the modal
    } else {
      toast({
        title: "Error",
        description: "Could not submit application. Please try again.",
        variant: "destructive"
      });
    }
    setIsRegionalSubmitting(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <Helmet>
        <title>Buy a Franchise | Pinnacle X</title>
        <meta name="description" content="Invest in top franchise brands in Pakistan and internationally. Find your perfect business match." />
      </Helmet>

      {/* Hero Section */}
      <div className="relative bg-slate-900 py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0">
          <img alt="Business handshake in modern office" className="w-full h-full object-cover opacity-20" src="https://images.unsplash.com/photo-1686771416282-3888ddaf249b" />
        </div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Invest in Proven Success
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Access an exclusive portfolio of high-growth franchise opportunities. We connect ambitious investors with established brands ready to scale.
          </p>
        </div>
      </div>

      {/* Client Logos Section */}
      <div className="bg-white py-12 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-slate-500 mb-8">Top Franchise Opportunities</p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            <img alt="Franchise Brand 1" className="h-12 w-auto object-contain" src="https://images.unsplash.com/photo-1697564265108-446bd9988284" />
            <img alt="Franchise Brand 2" className="h-12 w-auto object-contain" src="https://images.unsplash.com/photo-1697564265108-446bd9988284" />
            <img alt="Franchise Brand 3" className="h-12 w-auto object-contain" src="https://images.unsplash.com/photo-1602149587437-389d51889ef5" />
            <img alt="Franchise Brand 4" className="h-12 w-auto object-contain" src="https://images.unsplash.com/photo-1523286877159-d9636545890c" />
            <img alt="Franchise Brand 5" className="h-12 w-auto object-contain" src="https://images.unsplash.com/photo-1618487113651-a8604c0fd3c7" />
            <img alt="Franchise Brand 6" className="h-12 w-auto object-contain" src="https://images.unsplash.com/photo-1613096108577-4afcfa4a4d18" />
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-white py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">Why Invest Through Pinnacle X?</h2>
            <p className="text-gray-600 mt-4">We streamline your journey from investor to business owner.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Search className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Curated Opportunities</h3>
              <p className="text-gray-600">We pre-vet every brand for financial health, operational support, and market potential.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Market Analysis</h3>
              <p className="text-gray-600">Get detailed insights on location demographics, competition, and ROI projections.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Legal & Negotiation</h3>
              <p className="text-gray-600">Our experts guide you through franchise agreements and lease negotiations.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area with Form */}
      <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12">
          
          {/* Sidebar / Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">How It Works</h3>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">1</div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Submit Your Profile</h4>
                    <p className="text-sm text-gray-600">Tell us about your budget, interests, and location preferences.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">2</div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Consultation</h4>
                    <p className="text-sm text-gray-600">Our consultants analyze your profile to find the best matches.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">3</div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Brand Discovery</h4>
                    <p className="text-sm text-gray-600">Meet with franchisors and review disclosure documents.</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="bg-slate-900 text-white p-6 rounded-xl">
              <h4 className="font-semibold mb-2 flex items-center gap-2"><Users className="w-5 h-5" /> Need quick assistance?</h4>
              <p className="text-slate-300 text-sm mb-4">Call our franchise hotline for immediate questions.</p>
              <p className="text-xl font-bold text-blue-400">+92 300 8289809</p>
            </div>
          </div>

          {/* Form Container */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-blue-600 p-6 sm:p-8 text-white">
                <h2 className="text-2xl font-bold mb-2">Investor Inquiry Form</h2>
                <p className="text-blue-100">Complete this form to access our private franchise listings.</p>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" name="fullName" placeholder="Your Full Name" required value={formData.fullName} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" name="phone" placeholder="+92 300 1234567" required value={formData.phone} onChange={handleChange} />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" name="email" type="email" placeholder="you@example.com" required value={formData.email} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">City of Interest</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <Input id="city" name="city" className="pl-9" placeholder="e.g. Karachi, Lahore" required value={formData.city} onChange={handleChange} />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="investmentRange">Investment Budget (PKR)</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <Input id="investmentRange" name="investmentRange" className="pl-9" placeholder="e.g. 5M - 10M" required value={formData.investmentRange} onChange={handleChange} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="preferredIndustry">Preferred Industry</Label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <Input id="preferredIndustry" name="preferredIndustry" className="pl-9" placeholder="e.g. Food, Education" required value={formData.preferredIndustry} onChange={handleChange} />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Additional Requirements</Label>
                  <Textarea 
                    id="message" 
                    name="message" 
                    placeholder="Are you interested in specific brands? Do you own property?" 
                    className="h-24"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg font-semibold" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Submitting...
                    </>
                  ) : (
                    "Find My Franchise"
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Regional Head Section */}
      <div className="bg-slate-50 py-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Become our Regional Head</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">
            Join our elite network of regional leaders. We are looking for experienced professionals to lead franchise development in key regions across Pakistan.
          </p>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-12">
            {regionalHeads.map((head, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all border border-slate-100">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900">{head.name}</h3>
                <p className="text-sm text-blue-600 font-medium mt-1">{head.region}</p>
              </div>
            ))}
          </div>

          <Dialog open={isRegionalOpen} onOpenChange={setIsRegionalOpen}>
            <DialogTrigger asChild>
              <Button className="bg-slate-900 text-white hover:bg-slate-800 px-8 py-6 text-lg font-semibold shadow-lg hover:scale-105 transition-all">
                <UserPlus className="mr-2 h-5 w-5" />
                Apply for Regional Head Position
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] bg-white border border-slate-200 shadow-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-slate-900">Apply for Regional Head</DialogTitle>
                <DialogDescription className="text-slate-600">
                  Lead franchise expansion in your region. Submit your details below.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleRegionalSubmit} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="rh-name" className="text-slate-800 font-medium">Full Name</Label>
                  <Input 
                    id="rh-name" 
                    name="name" 
                    required 
                    value={regionalForm.name} 
                    onChange={handleRegionalChange}
                    placeholder="e.g. Ali Ahmed"
                    className="border-slate-300 focus:border-blue-500 focus:ring-blue-500 bg-white text-slate-900 placeholder:text-slate-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rh-email" className="text-slate-800 font-medium">Email Address</Label>
                  <Input 
                    id="rh-email" 
                    name="email" 
                    type="email"
                    required 
                    value={regionalForm.email} 
                    onChange={handleRegionalChange}
                    placeholder="ali@example.com"
                    className="border-slate-300 focus:border-blue-500 focus:ring-blue-500 bg-white text-slate-900 placeholder:text-slate-400"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="rh-phone" className="text-slate-800 font-medium">Phone</Label>
                    <Input 
                      id="rh-phone" 
                      name="phone" 
                      required 
                      value={regionalForm.phone} 
                      onChange={handleRegionalChange}
                      placeholder="+92..."
                      className="border-slate-300 focus:border-blue-500 focus:ring-blue-500 bg-white text-slate-900 placeholder:text-slate-400"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="rh-city" className="text-slate-800 font-medium">Current City</Label>
                    <Input 
                      id="rh-city" 
                      name="city" 
                      required 
                      value={regionalForm.city} 
                      onChange={handleRegionalChange}
                      placeholder="e.g. Multan"
                      className="border-slate-300 focus:border-blue-500 focus:ring-blue-500 bg-white text-slate-900 placeholder:text-slate-400"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rh-linkedin" className="text-slate-800 font-medium">LinkedIn / Portfolio URL</Label>
                  <Input 
                    id="rh-linkedin" 
                    name="linkedin" 
                    required 
                    value={regionalForm.linkedin} 
                    onChange={handleRegionalChange}
                    placeholder="https://linkedin.com/in/..."
                    className="border-slate-300 focus:border-blue-500 focus:ring-blue-500 bg-white text-slate-900 placeholder:text-slate-400"
                  />
                </div>
                
                {/* File Upload Section */}
                <div className="space-y-2">
                   <Label htmlFor="rh-file" className="text-slate-800 font-medium">Upload Resume / Photo (Max 5MB)</Label>
                   {!uploadedFile ? (
                     <div className="relative border-2 border-dashed border-slate-300 rounded-lg p-6 hover:bg-slate-50 transition-colors text-center cursor-pointer group">
                       <input 
                         type="file" 
                         id="rh-file" 
                         accept="image/*,.pdf,.doc,.docx" 
                         className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                         onChange={handleFileUpload}
                       />
                       <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2 group-hover:text-blue-500 transition-colors" />
                       <p className="text-sm text-slate-500 group-hover:text-slate-700">Click to upload or drag & drop</p>
                       <p className="text-xs text-slate-400 mt-1">PDF, Word, or Image</p>
                     </div>
                   ) : (
                     <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                       <div className="flex items-center gap-3 overflow-hidden">
                         <div className="bg-blue-100 p-2 rounded">
                           <Upload className="w-4 h-4 text-blue-600" />
                         </div>
                         <span className="text-sm font-medium text-slate-700 truncate">{uploadedFile.name}</span>
                       </div>
                       <Button type="button" variant="ghost" size="sm" onClick={removeFile} className="h-8 w-8 p-0 hover:bg-blue-100 hover:text-red-500">
                         <X className="w-4 h-4" />
                       </Button>
                     </div>
                   )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rh-experience" className="text-slate-800 font-medium">Experience Summary</Label>
                  <Textarea 
                    id="rh-experience" 
                    name="experience" 
                    required 
                    value={regionalForm.experience} 
                    onChange={handleRegionalChange}
                    placeholder="Briefly describe your relevant experience in sales or management..."
                    className="h-24 border-slate-300 focus:border-blue-500 focus:ring-blue-500 bg-white text-slate-900 placeholder:text-slate-400"
                  />
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3" disabled={isRegionalSubmitting}>
                  {isRegionalSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...
                    </>
                  ) : (
                    "Submit Application"
                  )}
                </Button>
              </form>
            </DialogContent>
          </Dialog>

        </div>
      </div>
    </div>
  );
};

export default BuyFranchise;