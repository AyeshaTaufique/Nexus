import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  MessageSquare, 
  UserPlus, 
  CheckCircle2,
  MoreVertical,
  Mail,
  Loader2
} from 'lucide-react';
import { motion } from 'motion/react';
import { mockStartups } from '../../data/mockData';

export const EntrepreneursPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Find Entrepreneurs</h1>
          <p className="text-gray-500">Discover promising startups looking for investment</p>
        </div>
        <div className="flex items-center gap-3">
           <span className="text-sm font-bold text-gray-400 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">4 results</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-64 space-y-8">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest px-1">Industry</h3>
            <div className="space-y-2">
              {['FinTech', 'CleanTech', 'HealthTech', 'AgTech'].map(industry => (
                <label key={industry} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white hover:shadow-sm cursor-pointer transition-all border border-transparent hover:border-gray-100">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                  <span className="text-sm font-medium text-gray-600">{industry}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest px-1">Funding Range</h3>
            <div className="space-y-2">
              {['< $500K', '$500K - $1M', '$1M - $5M', '> $5M'].map(range => (
                <label key={range} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white hover:shadow-sm cursor-pointer transition-all border border-transparent hover:border-gray-100">
                  <input type="radio" name="funding" className="w-4 h-4 rounded-full border-gray-300 text-blue-600 focus:ring-blue-500" />
                  <span className="text-sm font-medium text-gray-600">{range}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Startups List */}
        <div className="flex-1 space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search startups by name, industry, or keywords..." 
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockStartups.map((startup) => (
              <motion.div 
                key={startup.id}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-all"
              >
                <div className="p-6 flex-1 space-y-6">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4">
                      <img src={startup.avatar} alt={startup.founder} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
                      <div>
                         <h3 className="text-lg font-bold text-gray-900">{startup.founder}</h3>
                         <p className="text-sm font-medium text-gray-500">{startup.name}</p>
                      </div>
                    </div>
                    <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">{startup.industry}</span>
                  </div>

                  <div className="flex gap-2">
                     <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">{startup.location}</span>
                     <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md">Founded {startup.foundedDate}</span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Pitch Summary</h4>
                    <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 font-sans">
                      {startup.pitchSummary}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between gap-3">
                   <button className="flex-1 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-bold text-gray-600 flex items-center justify-center gap-2 hover:bg-gray-50 transition-all">
                      <MessageSquare className="w-4 h-4" /> Message
                   </button>
                   <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all">
                      View Profile
                   </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
