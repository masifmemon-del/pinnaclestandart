import React from 'react';
import { Helmet } from 'react-helmet';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blogs = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <Helmet>
        <title>Blogs & Insights | Pinnacle X</title>
        <meta name="description" content="Expert insights on franchise markets in Pakistan, UAE, USA, KSA, Africa, and Indonesia." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Industry Insights</h1>
          <p className="text-lg text-gray-600">Trends, analysis, and opportunities from the world of franchising.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Blog Post 1 */}
          <article className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-slate-100 flex flex-col">
            <div className="h-56 overflow-hidden relative">
              <img alt="Busy market street in Lahore, Pakistan" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src="https://images.unsplash.com/photo-1637945418804-6de0e1ed3c59" />
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                <span className="text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded-full">Pakistan Market</span>
                <div className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Nov 20, 2023</div>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2">The Future of Franchising in Pakistan</h2>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">Despite economic challenges, the food and retail sectors in Pakistan continue to show resilience. We explore why international brands are still bullish on the Pakistani consumer market.</p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                 <div className="flex items-center gap-2 text-sm text-gray-500">
                   <User className="w-3 h-3" /> Pinnacle Team
                 </div>
                 <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                   Read More <ArrowRight className="w-3 h-3" />
                 </button>
              </div>
            </div>
          </article>

          {/* Blog Post 2 */}
          <article className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-slate-100 flex flex-col">
            <div className="h-56 overflow-hidden relative">
              <img alt="Modern Dubai skyline with Burj Khalifa" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src="https://images.unsplash.com/photo-1584453126069-39245222a43d" />
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                <span className="text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded-full">UAE Market</span>
                <div className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Nov 15, 2023</div>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2">Navigating the UAE Franchise Landscape</h2>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">Dubai and Abu Dhabi remain hubs for luxury and service-based franchises. Learn about the legal requirements and cultural nuances for success in the Emirates.</p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                 <div className="flex items-center gap-2 text-sm text-gray-500">
                   <User className="w-3 h-3" /> Sarah Ahmed
                 </div>
                 <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                   Read More <ArrowRight className="w-3 h-3" />
                 </button>
              </div>
            </div>
          </article>

          {/* Blog Post 3 */}
          <article className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-slate-100 flex flex-col">
            <div className="h-56 overflow-hidden relative">
              <img alt="Times Square New York City busy street" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src="https://images.unsplash.com/photo-1595330720609-7716dda8fba3" />
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                <span className="text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded-full">USA Market</span>
                <div className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Oct 30, 2023</div>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2">USA: The Mature Giant</h2>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">The US market is competitive but vast. We break down emerging trends in health, wellness, and senior care franchising across the states.</p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                 <div className="flex items-center gap-2 text-sm text-gray-500">
                   <User className="w-3 h-3" /> John Doe
                 </div>
                 <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                   Read More <ArrowRight className="w-3 h-3" />
                 </button>
              </div>
            </div>
          </article>

          {/* Blog Post 4 */}
          <article className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-slate-100 flex flex-col">
            <div className="h-56 overflow-hidden relative">
              <img alt="Modern architecture in Riyadh Saudi Arabia" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src="https://images.unsplash.com/photo-1648614154065-a7726d454c59" />
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                <span className="text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded-full">KSA Market</span>
                <div className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Oct 25, 2023</div>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2">Opportunities Unlocked in Saudi Arabia</h2>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">Vision 2030 has opened floodgates for entertainment and tourism franchises in KSA. Here is what investors need to know.</p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                 <div className="flex items-center gap-2 text-sm text-gray-500">
                   <User className="w-3 h-3" /> Bilal Khan
                 </div>
                 <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                   Read More <ArrowRight className="w-3 h-3" />
                 </button>
              </div>
            </div>
          </article>

          {/* Blog Post 5 */}
          <article className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-slate-100 flex flex-col">
            <div className="h-56 overflow-hidden relative">
              <img alt="Cape Town city view South Africa" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src="https://images.unsplash.com/photo-1648394679228-59de8128f28d" />
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                <span className="text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded-full">Africa Market</span>
                <div className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Oct 10, 2023</div>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2">Africa: The Next Frontier</h2>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">Rapid urbanization in Nigeria, Kenya, and South Africa presents a blue ocean for fast-moving consumer goods franchises.</p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                 <div className="flex items-center gap-2 text-sm text-gray-500">
                   <User className="w-3 h-3" /> Global Insights
                 </div>
                 <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                   Read More <ArrowRight className="w-3 h-3" />
                 </button>
              </div>
            </div>
          </article>

          {/* Blog Post 6 */}
          <article className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-slate-100 flex flex-col">
            <div className="h-56 overflow-hidden relative">
              <img alt="Jakarta skyline Indonesia modern city" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" src="https://images.unsplash.com/photo-1622416997564-2f47a319d4bd" />
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                <span className="text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded-full">Indonesia Market</span>
                <div className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Sep 28, 2023</div>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2">Indonesia's Digital Franchise Revolution</h2>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">With a massive youth population, Indonesia is adopting tech-enabled franchise models faster than any other Southeast Asian nation.</p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                 <div className="flex items-center gap-2 text-sm text-gray-500">
                   <User className="w-3 h-3" /> Tech Analyst
                 </div>
                 <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                   Read More <ArrowRight className="w-3 h-3" />
                 </button>
              </div>
            </div>
          </article>

        </div>
      </div>
    </div>
  );
};

export default Blogs;