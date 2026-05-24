import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Send, 
  Paperclip, 
  MoreVertical, 
  ChevronLeft,
  Search,
  Phone,
  Video,
  Smile
} from 'lucide-react';
import { motion } from 'motion/react';

export const ChatPage = () => {
  const { userId } = useParams();
  const [msg, setMsg] = useState('');

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-140px)] flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white z-10">
        <div className="flex items-center gap-4">
          <Link to="/messages" className="p-2 -ml-2 text-gray-400 hover:text-gray-600 lg:hidden">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold border-2 border-white shadow-sm">
              SJ
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
          </div>
          <div>
            <h2 className="text-sm font-bold text-gray-900">Sarah Johnson</h2>
            <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest leading-none">Online Now</p>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
           <button className="p-2.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
             <Phone className="w-5 h-5" />
           </button>
           <button className="p-2.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
             <Video className="w-5 h-5" />
           </button>
           <button className="p-2.5 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-xl transition-all">
             <MoreVertical className="w-5 h-5" />
           </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/20">
         <div className="flex justify-center mb-8">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-white border border-gray-100 px-3 py-1 rounded-full shadow-sm">Conversation Started</span>
         </div>

         <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-200 border border-gray-100" />
            <div className="space-y-1">
               <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-gray-100 shadow-sm max-w-md">
                 <p className="text-sm text-gray-700 leading-relaxed font-sans">
                   Hello! I just reviewed your deck. The revenue projections look very promising, but I'd like to dive deeper into your customer acquisition strategy.
                 </p>
               </div>
               <span className="text-[9px] text-gray-400 font-bold ml-2">10:15 AM</span>
            </div>
         </div>

         <div className="flex items-start gap-3 flex-row-reverse">
            <div className="w-8 h-8 rounded-full bg-blue-600 border border-blue-500 shadow-lg shadow-blue-100" />
            <div className="space-y-1 text-right">
               <div className="bg-blue-600 p-4 rounded-2xl rounded-tr-none shadow-md max-w-md text-left">
                 <p className="text-sm text-white leading-relaxed font-sans">
                   Great to hear! We've actually been iterating on that. I can share some preliminary results from our latest pilot program if you're interested.
                 </p>
               </div>
               <span className="text-[9px] text-gray-400 font-bold mr-2">10:18 AM</span>
            </div>
         </div>

         <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-200 border border-gray-100" />
            <div className="space-y-1">
               <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-gray-100 shadow-sm max-w-md">
                 <div className="flex items-center gap-3 p-2 bg-gray-50 rounded-xl border border-gray-100 mb-2">
                    <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                       <Smile className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-gray-900 truncate">Acquisition_Stratey.pdf</p>
                      <p className="text-[10px] text-gray-400">2.4 MB</p>
                    </div>
                 </div>
                 <p className="text-sm text-gray-700 leading-relaxed font-sans">
                   That would be fantastic. Please send it over whenever you can!
                 </p>
               </div>
               <span className="text-[9px] text-gray-400 font-bold ml-2">10:20 AM</span>
            </div>
         </div>
      </div>

      {/* Footer */}
      <div className="p-4 bg-white border-t border-gray-100">
         <form 
           className="flex items-center gap-2 max-w-4xl mx-auto"
           onSubmit={(e) => { e.preventDefault(); setMsg(''); }}
         >
            <button type="button" className="p-2.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
              <Paperclip className="w-5 h-5" />
            </button>
            <div className="flex-1 relative">
              <input 
                type="text" 
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Write a message..."
                className="w-full pl-4 pr-12 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all text-sm font-medium"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
                 <button type="button" className="p-2 text-gray-400 hover:text-amber-500 transition-all">
                   <Smile className="w-5 h-5" />
                 </button>
                 <button type="submit" className="p-2 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 active:scale-95 transition-all">
                   <Send className="w-5 h-5" />
                 </button>
              </div>
            </div>
         </form>
      </div>
    </div>
  );
};
