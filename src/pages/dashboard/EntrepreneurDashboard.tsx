import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  MessageSquare, 
  TrendingUp, 
  Eye, 
  Plus,
  ArrowUpRight,
  Search,
  Bell,
  Wallet,
  Calendar,
  Video,
  FileCheck,
  ShieldCheck,
  Play,
  TrendingDown,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';

export const EntrepreneurDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { 
    entrepreneurBalance, 
    meetings, 
    documents, 
    transactions, 
    startTour 
  } = useNexus();

  const confirmedMeetings = meetings.filter(m => m.status === 'Confirmed');

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Hero card badge */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-emerald-50 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="relative z-10 space-y-3 max-w-xl">
          <div className="bg-white/10 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest w-fit border border-white/5">
            Active Founder Matrix
          </div>
          <h1 className="text-3xl font-black tracking-tight leading-tight">Welcome back, {user?.name || 'Sarah'}!</h1>
          <p className="text-sm text-emerald-100/90 leading-relaxed font-semibold">
            Manage your Seed Round, coordinate live investor matchmaking, draft term sheets, and keep track of incoming Venture Capital reserves.
          </p>
          <div className="pt-2">
            <button 
              onClick={startTour}
              className="px-5 py-2.5 bg-white text-emerald-750 text-emerald-700 hover:bg-slate-50 font-black rounded-xl text-xs flex items-center gap-2 transition-all cursor-pointer shadow-md uppercase tracking-wider"
            >
              <Play className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" /> Start Guided Tour
            </button>
          </div>
        </div>
        <div className="relative z-10 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 p-5 w-full md:w-80 space-y-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-emerald-250 text-amber-100 uppercase tracking-widest leading-none block">Capital Raised Reserves</span>
            <p className="text-3xl font-extrabold tracking-tight">${entrepreneurBalance.toLocaleString()}</p>
          </div>
          <div className="border-t border-white/10 pt-3 flex items-center justify-between text-xs font-semibold text-emerald-100">
            <span>Escrow Funding Account</span>
            <span className="text-emerald-350 font-extrabold uppercase tracking-wider text-[9px]">Verified</span>
          </div>
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
              <MessageSquare className="w-6 h-6" />
            </div>
            <span className="flex items-center gap-1 text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3" />
              +12%
            </span>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Matched Discussions</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">14</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
              <Users className="w-6 h-6" />
            </div>
            <span className="flex items-center gap-1 text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3" />
              +8%
            </span>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Syndicate Connections</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">42</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-amber-50 rounded-xl text-amber-600">
              <Bell className="w-6 h-6" />
            </div>
            <span className="flex items-center gap-1 text-red-650 text-xs font-bold bg-red-50 px-2 py-0.5 rounded-full">
              2 new
            </span>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Secured Match Invitations</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">{meetings.length}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-violet-50 rounded-xl text-violet-600">
              <Eye className="w-6 h-6" />
            </div>
            <span className="flex items-center gap-1 text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
              <TrendingUp className="w-3 h-3" />
              +24%
            </span>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Venture Memorandum Views</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">1.2k</h3>
          </div>
        </div>
      </div>

      {/* Navigation section */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { icon: Calendar, label: 'Meetings Calendar', desc: `${confirmedMeetings.length} Confirmed`, path: '/calendar', color: 'text-blue-600 bg-blue-50' },
          { icon: Video, label: 'Call Room', desc: 'Secure Video Lines', path: '/video-calls', color: 'text-purple-600 bg-purple-50' },
          { icon: FileCheck, label: 'Legal Agreements', desc: `${documents.length} Agreements`, path: '/documents', color: 'text-amber-600 bg-amber-50' },
          { icon: Wallet, label: 'Capital Reserves', desc: 'Financial Auditing', path: '/payments', color: 'text-emerald-600 bg-emerald-50' },
          { icon: ShieldCheck, label: 'Encryption Keys', desc: 'Secure MFA Status', path: '/security', color: 'text-slate-700 bg-slate-100' }
        ].map((mod) => (
          <div 
            key={mod.label}
            onClick={() => navigate(mod.path)}
            className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs hover:border-emerald-100 hover:shadow-md cursor-pointer transition-all flex flex-col justify-between h-24 group"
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

      {/* Live Activity & Information Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Audited Transactions */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-50 flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-base">Recent Funding Ingress Logs</h3>
              <button 
                onClick={() => navigate('/payments')}
                className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1 cursor-pointer"
              >
                Go to Wallet <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="divide-y divide-gray-50">
              {transactions.length === 0 ? (
                <div className="p-8 text-center text-gray-450 text-xs">No capital transactions verified yet.</div>
              ) : (
                transactions.slice(0, 3).map((tx) => (
                  <div key={tx.id} className="p-4 flex items-center justify-between gap-2 text-xs font-semibold">
                    <div className="flex items-center gap-2.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <div>
                        <p className="text-gray-900 font-bold">{tx.reference}</p>
                        <p className="text-[10px] text-gray-400 font-medium">Uploader: {tx.sender} • {tx.date}</p>
                      </div>
                    </div>
                    <span className="font-mono font-extrabold text-emerald-600">+${tx.amount.toLocaleString()}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Growth Sentiment charts */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden p-6 space-y-4">
            <h3 className="font-bold text-gray-950 text-base">Monthly Capital Deployment index</h3>
            <div className="h-44 flex items-end gap-2 px-8 pt-4">
              {[50, 25, 65, 40, 85, 60, 95].map((h, i) => (
                <div key={i} className="flex-1 bg-emerald-100 rounded-t-lg transition-all hover:bg-emerald-600 group relative" style={{ height: `${h}%` }}>
                  <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[9px] font-bold px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    {h}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Recommended Investors list */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
             <div className="p-6 border-b border-gray-50">
               <h2 className="text-base font-bold text-gray-900">Recommended Investors</h2>
             </div>
             <div className="divide-y divide-gray-50">
               {[
                 { name: 'Robert Morgan', focus: 'DeepTech / AI', firm: 'Nexus VC Partner' },
                 { name: 'David Chen', focus: 'CleanTech', firm: 'Apex Capital' },
                 { name: 'Ayesha Khan', focus: 'SaaS / Web3', firm: 'Galaxy Venture Pool' }
               ].map((inv, idx) => (
                 <div key={idx} className="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors">
                   <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-700 border-2 border-white shadow-xs flex-shrink-0 flex items-center justify-center font-bold text-xs font-sans">
                     {inv.name.split(' ').map(n=>n[0]).join('')}
                   </div>
                   <div className="flex-1 min-w-0">
                     <p className="text-xs font-bold text-gray-900 truncate">{inv.name}</p>
                     <p className="text-[10px] text-gray-400 truncate">{inv.firm} • {inv.focus}</p>
                   </div>
                   <button 
                     onClick={() => {
                       toast.success(`Requesting connections to ${inv.name}`);
                     }}
                     className="text-xs font-bold text-emerald-600 hover:text-emerald-700 cursor-pointer"
                   >
                     Connect
                   </button>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
