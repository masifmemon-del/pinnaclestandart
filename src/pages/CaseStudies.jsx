import React from 'react';
import { Helmet } from 'react-helmet';
import { ArrowRight } from 'lucide-react';

const CaseStudies = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <Helmet>
        <title>Case Studies | Pinnacle X</title>
        <meta name="description" content="Real success stories of franchise growth and brand expansion in Pakistan and UAE." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Success Stories</h1>
          <p className="text-lg text-gray-600">See how we transform businesses into market leaders.</p>
        </div>

        <div className="space-y-12">
          
          {/* Case Study 1 */}
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="lg:w-1/2 h-64 lg:h-auto relative">
              <img alt="Traditional Pakistani Chai Dhabba tea stall" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1465505795523-a56678bca9d0" />
            </div>
            <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Pakistan</span>
                <span className="text-xs font-medium text-gray-500">Food & Beverage</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Scaling 'Chai Wala' from Local Cart to National Brand</h2>
              <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-r-lg">
                <p className="font-bold text-green-800">200% Revenue Growth in 12 Months</p>
              </div>
              <p className="text-gray-600 mb-8 leading-relaxed">We helped this local tea startup standardize their operations, create a franchise model, and expand to 15 cities across Pakistan.</p>
              <button className="text-blue-600 font-bold hover:text-blue-700 inline-flex items-center gap-2 self-start group">
                View Full Case Study 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Case Study 2 (Reversed Layout) */}
          <div className="flex flex-col lg:flex-row-reverse gap-8 lg:gap-12 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="lg:w-1/2 h-64 lg:h-auto relative">
              <img alt="Luxury modern gym interior with equipment" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1673887910180-d5ad1345cb5f" />
            </div>
            <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">UAE</span>
                <span className="text-xs font-medium text-gray-500">Health & Wellness</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Launching 'FitZone' Gyms in Dubai</h2>
              <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-r-lg">
                <p className="font-bold text-green-800">Sold 5 Franchise Units Pre-Launch</p>
              </div>
              <p className="text-gray-600 mb-8 leading-relaxed">Our market research identified a gap in affordable luxury fitness. We developed the brand identity and secured prime real estate locations.</p>
              <button className="text-blue-600 font-bold hover:text-blue-700 inline-flex items-center gap-2 self-start group">
                View Full Case Study 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Case Study 3 */}
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="lg:w-1/2 h-64 lg:h-auto relative">
              <img alt="Modern electronics retail store interior" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1695024830171-30c5496ff799" />
            </div>
            <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Pakistan</span>
                <span className="text-xs font-medium text-gray-500">Retail</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Revitalizing 'TechHub' Retail Chain</h2>
              <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-r-lg">
                <p className="font-bold text-green-800">Operational Efficiency Increased by 40%</p>
              </div>
              <p className="text-gray-600 mb-8 leading-relaxed">Through our management training and strategic planning, TechHub streamlined their inventory and improved customer service scores nationwide.</p>
              <button className="text-blue-600 font-bold hover:text-blue-700 inline-flex items-center gap-2 self-start group">
                View Full Case Study 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CaseStudies;