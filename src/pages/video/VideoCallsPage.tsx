import React, { useState, useEffect } from 'react';
import { useNexus } from '../../context/NexusContext';
import { useAuth } from '../../context/AuthContext';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Monitor, 
  MonitorOff, 
  PhoneOff, 
  PhoneCall, 
  ShieldCheck, 
  Clock, 
  CircleDot, 
  ChevronRight, 
  ScreenShare, 
  Plus, 
  Search, 
  UserPlus, 
  MessageSquare 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';

export const VideoCallsPage = () => {
  const { user } = useAuth();
  const { 
    currentCall, 
    startCall, 
    endCall, 
    toggleMute, 
    toggleVideo, 
    toggleScreenShare 
  } = useNexus();

  const [targetContact, setTargetContact] = useState('');

  const formatDuration = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartCall = (e: React.FormEvent) => {
    e.preventDefault();
    const contact = targetContact || (user?.role === 'investor' ? 'Sarah Johnson' : 'Robert Morgan');
    startCall(contact);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 h-[calc(100vh-140px)] flex flex-col">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 flex-shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Collaboration Call Terminal</h1>
          <p className="text-gray-500 text-sm">Initiate high-fidelity video meetings with end-to-end security</p>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-8 min-h-0">
        {/* Left Control Bar */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-gray-900">Virtual Room Setup</h2>
              <p className="text-xs text-gray-400 leading-normal">Instantly dial active startup founders or partners.</p>
            </div>

            {currentCall.status === 'idle' ? (
              <form onSubmit={handleStartCall} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Call recipient</label>
                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input 
                      type="text"
                      placeholder={user?.role === 'investor' ? "e.g., Sarah Johnson" : "e.g., Robert Morgan"}
                      value={targetContact}
                      onChange={(e) => setTargetContact(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 text-sm font-medium"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 text-white hover:bg-blue-700 rounded-xl font-bold flex items-center justify-center gap-2 text-xs transition-colors shadow-md shadow-blue-100 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" /> Start Video Chamber
                </button>
              </form>
            ) : (
              <div className="p-4 bg-amber-50/20 border border-amber-100/50 rounded-2xl space-y-3">
                <div className="flex items-center gap-2 text-amber-600">
                  <CircleDot className="w-4 h-4 animate-pulse flex-shrink-0" />
                  <span className="text-xs font-bold uppercase tracking-wider">Chamber State: {currentCall.status}</span>
                </div>
                <p className="text-xs text-amber-800 leading-relaxed font-medium">
                  An encrypted secure peer-to-peer session is currently configured for <span className="font-bold underline">{currentCall.callerName}</span>.
                </p>
                {currentCall.status === 'connected' && (
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-700 pt-1">
                    <Clock className="w-4 h-4 text-blue-500" />
                    <span>Duration: {formatDuration(currentCall.duration)}</span>
                  </div>
                )}
              </div>
            )}

            {/* Quick Speed Dial list */}
            <div className="space-y-3 pt-2">
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Active Collaterals</h3>
              <div className="space-y-2">
                {[
                  { name: 'Sarah Johnson', role: 'Founder, TechWave AI', online: true },
                  { name: 'David Chen', role: 'Founder, GreenLife Solutions', online: false },
                  { name: 'Robert Morgan', role: 'Venture Partner', online: true }
                ]
                .filter(c => c.name !== user?.name)
                .map((contact) => (
                  <div key={contact.name} className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 font-bold flex items-center justify-center text-xs relative flex-shrink-0">
                        {contact.name.split(' ').map(n=>n[0]).join('')}
                        {contact.online && <span className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border border-white" />}
                      </div>
                      <div className="min-w-0 leading-tight">
                        <p className="text-xs font-bold text-gray-800 truncate">{contact.name}</p>
                        <p className="text-[10px] text-gray-400 truncate">{contact.role}</p>
                      </div>
                    </div>
                    {currentCall.status === 'idle' && (
                      <button 
                        onClick={() => startCall(contact.name)}
                        className="p-1.5 hover:bg-blue-50 text-blue-600 rounded-lg transition-all cursor-pointer"
                        title="Quick Call"
                      >
                        <PhoneCall className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-50/50 flex gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div className="leading-tight">
              <h4 className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">P2P Shield Active</h4>
              <p className="text-[9px] text-emerald-600 font-medium leading-relaxed mt-0.5">SHA-256 end-to-end media and audio streaming encapsulation enabled.</p>
            </div>
          </div>
        </div>

        {/* Call View Terminal Space */}
        <div className="lg:col-span-3 bg-gray-950 rounded-2xl border border-gray-900 overflow-hidden relative flex flex-col items-center justify-center min-h-[400px]">
          {currentCall.status === 'idle' && (
            <div className="text-center space-y-4 max-w-sm p-8 z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-900 border border-gray-800 shadow-xl text-gray-500 mb-2">
                <Video className="w-8 h-8" />
              </div>
              <h3 className="text-white font-bold text-lg">Chamber is Inactive</h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                Connect peer sessions with investors or corporate founders by picking a partner from the sidebar directory.
              </p>
              <button 
                onClick={() => startCall(user?.role==='investor' ? 'Sarah Johnson' : 'Robert Morgan')}
                className="mt-2 px-6 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-all cursor-pointer shadow-lg shadow-blue-900/40"
              >
                Launch Primary Line
              </button>
            </div>
          )}

          {currentCall.status === 'calling' && (
            <div className="text-center space-y-6 max-w-sm p-8 z-10">
              <div className="relative inline-block">
                <span className="absolute -inset-2 rounded-full bg-blue-500/20 animate-ping" />
                <div className="w-20 h-20 rounded-full bg-blue-600 border-2 border-blue-400 flex items-center justify-center text-white text-2xl font-black shadow-2xl relative z-10">
                  {currentCall.callerName.split(' ').map(n=>n[0]).join('')}
                </div>
              </div>
              <div className="space-y-1">
                <h3 className="text-white font-bold text-lg">Calling {currentCall.callerName}...</h3>
                <p className="text-blue-400 text-xs font-mono uppercase tracking-widest animate-pulse">Assigning secure trunk line</p>
              </div>

              <div className="pt-4 flex justify-center">
                <button 
                  onClick={endCall}
                  className="p-4 bg-red-600 hover:bg-red-700 hover:scale-105 rounded-full text-white shadow-xl shadow-red-900/50 cursor-pointer transition-all"
                >
                  <PhoneOff className="w-6 h-6" />
                </button>
              </div>
            </div>
          )}

          {currentCall.status === 'connected' && (
            <div className="absolute inset-0 flex flex-col justify-between p-6">
              {/* Top Details */}
              <div className="flex items-center justify-between z-10">
                <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-bold text-white tracking-wide">SECURE CALL: {currentCall.callerName}</span>
                </div>
                <div className="bg-black/50 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-xs font-bold text-gray-300 font-mono">
                  {formatDuration(currentCall.duration)}
                </div>
              </div>

              {/* Video Grid Placeholder */}
              <div className="absolute inset-0 flex flex-col md:flex-row gap-4 p-16 pt-20">
                {/* Secondary Feed: Target Member */}
                <div className="flex-1 bg-gray-900/80 rounded-2xl border border-white/5 relative overflow-hidden flex items-center justify-center min-h-[160px]">
                  {currentCall.isVideoOn ? (
                    <img 
                      src={`https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600`}
                      alt="Sarah" 
                      className="absolute inset-0 w-full h-full object-cover opacity-80" 
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="text-center space-y-2">
                      <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center text-white text-xl font-bold font-sans">
                        SJ
                      </div>
                      <p className="text-xs font-bold text-gray-400">Video Signal Disabled</p>
                    </div>
                  )}

                  {/* Corner indicator */}
                  <div className="absolute bottom-4 left-4 bg-black/60 px-2.5 py-1 rounded-lg text-[10px] font-bold text-white tracking-widest border border-white/5 uppercase">
                    Sarah (TechWave AI)
                  </div>
                </div>

                {/* Primary Feed: Self */}
                <div className="flex-1 bg-gray-900/80 rounded-2xl border border-white/5 relative overflow-hidden flex items-center justify-center min-h-[160px]">
                  {/* Self Cam Indicator */}
                  {!currentCall.isMuted ? (
                    <div className="absolute top-4 right-4 bg-blue-600/90 p-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider text-white border border-blue-400/20">
                      Mic Live
                    </div>
                  ) : (
                    <div className="absolute top-4 right-4 bg-red-600/95 p-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider text-white border border-red-400/20 flex items-center gap-1">
                      <MicOff className="w-3 h-3" /> Muted
                    </div>
                  )}

                  {currentCall.isScreenSharing ? (
                    <div className="p-6 text-center space-y-2">
                      <Monitor className="w-12 h-12 text-blue-500 mx-auto animate-bounce" />
                      <p className="text-xs font-bold text-white font-sans">You are sharing your corporate display</p>
                    </div>
                  ) : (
                    <div className="text-center space-y-2">
                      <div className="w-16 h-16 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center text-xl font-bold font-sans border border-blue-500/30">
                        AY
                      </div>
                      <p className="text-xs font-bold text-gray-400">Self: Ayesha (Investor)</p>
                    </div>
                  )}

                  {/* Corner indicator */}
                  <div className="absolute bottom-4 left-4 bg-black/60 px-2.5 py-1 rounded-lg text-[10px] font-bold text-white tracking-widest border border-white/5 uppercase">
                    Ayesha (Nexus VC)
                  </div>
                </div>
              </div>

              {/* Footer Controls Toolbar */}
              <div className="mt-auto mx-auto flex items-center gap-4 bg-gray-900/90 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10 z-10">
                <button
                  onClick={toggleMute}
                  className={`p-3 rounded-xl cursor-pointer transition-all ${
                    currentCall.isMuted 
                      ? 'bg-red-600 hover:bg-red-700 text-white' 
                      : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                  }`}
                  title={currentCall.isMuted ? 'Unmute Mic' : 'Mute Mic'}
                >
                  {currentCall.isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </button>

                <button
                  onClick={toggleVideo}
                  className={`p-3 rounded-xl cursor-pointer transition-all ${
                    !currentCall.isVideoOn 
                      ? 'bg-red-600 hover:bg-red-700 text-white' 
                      : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                  }`}
                  title={currentCall.isVideoOn ? 'Disable Camera' : 'Enable Camera'}
                >
                  {currentCall.isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </button>

                <button
                  onClick={toggleScreenShare}
                  className={`p-3 rounded-xl cursor-pointer transition-all ${
                    currentCall.isScreenSharing 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                  }`}
                  title="Share Screen"
                >
                  {currentCall.isScreenSharing ? <MonitorOff className="w-5 h-5" /> : <Monitor className="w-5 h-5" />}
                </button>

                <div className="w-px h-6 bg-white/10" />

                <button
                  onClick={endCall}
                  className="p-3 bg-red-650 hover:bg-red-700 text-white rounded-xl shadow-lg hover:scale-105 transition-all cursor-pointer flex items-center gap-2 text-xs font-bold"
                  title="Hang Up Call"
                >
                  <PhoneOff className="w-5 h-5" /> Leave
                </button>
              </div>
            </div>
          )}

          {currentCall.status === 'ended' && (
            <div className="text-center space-y-4 max-w-sm p-8 z-10 animate-pulse">
              <PhoneOff className="w-12 h-12 text-red-500 mx-auto" />
              <h3 className="text-white font-bold text-lg">Secure Call Suspended</h3>
              <p className="text-gray-500 text-xs">The connection was closed successfully. Tearing down peer media pipes...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
