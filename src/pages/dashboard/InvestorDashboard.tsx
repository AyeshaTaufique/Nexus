import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Globe, 
  UserPlus, 
  Search, 
  Filter, 
  ArrowRight,
  Plus,
  MessageSquare,
  Wallet,
  Calendar,
  Video,
  FileCheck,
  ShieldCheck,
  Compass,
  CheckCircle2,
  Clock,
  Play
} from 'lucide-react';
import { mockStartups } from '../../data/mockData';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';

export const InvestorDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { 
    investorBalance, 
    meetings, 
    documents, 
    transactions, 
    startTour, 
    startCall 
  } = useNexus();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);

  // Filter Startups
  const filteredStartups = mockStartups.filter((startup) => {
    const matchesSearch = startup.founder.toLowerCase().includes(searchQuery.toLowerCase()) || 
      startup.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      startup.pitchSummary.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesIndustry = selectedIndustry ? startup.industry === selectedIndustry : true;
    return matchesSearch && matchesIndustry;
  });

  const confirmedMeetings = meetings.filter(m => m.status === 'Confirmed');

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Visual Identity Hero Card */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-blue-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="relative z-10 space-y-3 max-w-xl">
          <div className="bg-white/10 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest w-fit border border-white/5">
            Active Venture Partner Workspace
          </div>
          <h1 className="text-3xl font-black tracking-tight leading-tight">Welcome to Nexus Console, {user?.name || 'Ayesha'}</h1>
          <p className="text-sm text-blue-100/90 leading-relaxed font-medium">
            Discover early-stage startups, manage legal term sheets in the Document Chamber, execute secure calls, and manage your sandbox wallet reserves.
          </p>
          <div className="pt-2">
            <button 
              onClick={startTour}
              className="px-5 py-2.5 bg-white text-blue-600 hover:bg-slate-50 font-black rounded-xl text-xs flex items-center gap-2 transition-all cursor-pointer shadow-md uppercase tracking-wider"
            >
              <Play className="w-3.5 h-3.5 text-blue-600 fill-blue-600" /> Launch Demo Walkthrough Guide
            </button>
          </div>
        </div>
        <div className="relative z-10 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 p-5 w-full md:w-80 space-y-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-blue-200 uppercase tracking-widest leading-none block">Wallet Reserve</span>
            <p className="text-3xl font-extrabold tracking-tight">${investorBalance.toLocaleString()}</p>
          </div>
          <div className="border-t border-white/10 pt-3 flex items-center justify-between text-xs font-semibold text-blue-100">
            <span>Verified Capital Liquid</span>
            <span className="text-emerald-400 font-bold uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-400/10 text-[9px]">Active</span>
          </div>
        </div>
      </div>

      {/* Direct Module Quick Navigation shortcuts */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { icon: Calendar, label: 'Meetings Calendar', desc: `${confirmedMeetings.length} Scheduled`, path: '/calendar', color: 'text-blue-600 bg-blue-50' },
          { icon: Video, label: 'Call Chamber', desc: 'Secure P2P Video', path: '/video-calls', color: 'text-purple-600 bg-purple-50' },
          { icon: FileCheck, label: 'Contract Room', desc: `${documents.length} Agreements`, path: '/documents', color: 'text-amber-600 bg-amber-50' },
          { icon: Wallet, label: 'Capital Wallet', desc: 'Deposit & Transfer', path: '/payments', color: 'text-emerald-600 bg-emerald-50' },
          { icon: ShieldCheck, label: 'Security & Keys', desc: 'MFA Status Active', path: '/security', color: 'text-slate-650 text-slate-700 bg-slate-100' }
        ].map((mod) => (
          <div 
            key={mod.label}
            onClick={() => navigate(mod.path)}
            className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs hover:border-blue-100 hover:shadow-md cursor-pointer transition-all flex flex-col justify-between h-24 group"
          >
            <div className={`p-2 rounded-xl w-fit ${mod.color} group-hover:scale-105 transition-transform`}>
              <mod.icon className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <h4 className="text-xs font-bold text-gray-900">{mod.label}</h4>
              <p className="text-[10px] text-gray-400 font-semibold pt-0.5">{mod.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Discover Startups Section */}
      <div className="space-y-6 pt-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900 tracking-tight">Active Venture Opportunities</h2>
            <p className="text-xs text-gray-400">Apply filtering or search inputs to shortlist candidate startups.</p>
          </div>
          {selectedIndustry && (
            <button 
              onClick={() => setSelectedIndustry(null)}
              className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
            >
              Clear Filter ({selectedIndustry})
            </button>
          )}
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text"
              placeholder="Search startups, founders, or pitches..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm font-sans"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide select-none">
            <Filter className="w-4 h-4 text-gray-400 flex-shrink-0" />
            {['FinTech', 'CleanTech', 'HealthTech', 'AgTech'].map(tech => (
              <button 
                key={tech} 
                onClick={() => setSelectedIndustry(tech === selectedIndustry ? null : tech)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border cursor-pointer whitespace-nowrap uppercase tracking-wider ${
                  tech === selectedIndustry 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm' 
                    : 'bg-white text-gray-600 border-gray-150 hover:bg-gray-50'
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {/* Startups grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredStartups.map((startup) => (
              <motion.div 
                key={startup.id}
                layoutId={`startup-${startup.id}`}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col justify-between"
              >
                <div className="p-6 space-y-6">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4">
                      <img 
                        src={startup.avatar} 
                        alt={startup.founder} 
                        className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h3 className="text-base font-bold text-gray-900 leading-tight">{startup.founder}</h3>
                        <p className="text-xs text-gray-400 font-bold">{startup.name}</p>
                      </div>
                    </div>
                    <span className="bg-blue-50 text-blue-700 text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-md border border-blue-105-shared">
                      {startup.industry}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <span className="text-[10px] bg-gray-50 text-gray-500 font-bold px-2 py-0.5 rounded border border-gray-100">{startup.location}</span>
                    <span className="text-[10px] bg-amber-50 text-amber-500 font-bold px-2 py-0.5 rounded border border-amber-100/30">Founded {startup.foundedDate}</span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Pitch Narrative</h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-sans line-clamp-3">
                      {startup.pitchSummary}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-3 border-y border-gray-50 text-xs font-semibold">
                    <div>
                      <p className="text-[9px] uppercase font-bold text-gray-400 mb-0.5">Funding Needs</p>
                      <p className="text-gray-900 font-mono font-bold">{startup.fundingNeed}</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase font-bold text-gray-400 mb-0.5">Team Size</p>
                      <p className="text-gray-900 font-bold">{startup.teamSize}</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between gap-3">
                  <button 
                    onClick={() => {
                      toast.success(`Broadcasting call sequence to ${startup.founder}...`);
                      startCall(startup.founder);
                      navigate('/video-calls');
                    }}
                    className="flex-1 text-xs font-bold text-slate-705 text-slate-700 hover:text-blue-600 px-3 py-2 border border-gray-100 bg-white rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <Video className="w-3.5 h-3.5" /> Call
                  </button>
                  <button 
                    onClick={() => navigate('/calendar')}
                    className="flex-1 text-xs font-bold text-white bg-blue-600 hover:bg-blue-750 hover:bg-blue-700 px-3 py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md shadow-blue-100 cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" /> Propose Slot
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
