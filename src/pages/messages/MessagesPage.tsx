import React, { useState } from 'react';
import { 
  Search, 
  MessageSquare, 
  Send, 
  User, 
  MoreVertical,
  Plus,
  Hash,
  Circle
} from 'lucide-react';
import { motion } from 'motion/react';

const mockChats = [
  { id: '1', name: 'Sarah Johnson', lastMsg: 'I have updated the pitch deck for your review.', time: '10:45 AM', online: true, unread: 2 },
  { id: '2', name: 'Michael Rodriguez', lastMsg: 'Looking forward to our meeting tomorrow.', time: 'Yesterday', online: false, unread: 0 },
  { id: '3', name: 'Jennifer Lee', lastMsg: 'Thanks for the feedback on the financials.', time: '2 days ago', online: true, unread: 0 },
  { id: '4', name: 'David Chen', lastMsg: 'The new packaging prototypes are ready.', time: '1 week ago', online: false, unread: 0 },
];

export const MessagesPage = () => {
  const [selectedChat, setSelectedChat] = useState(mockChats[0]);
  const [msg, setMsg] = useState('');

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-140px)] flex flex-col">
       <div className="flex-1 flex overflow-hidden bg-white rounded-2xl border border-gray-100 shadow-sm">
         {/* Sidebar */}
         <aside className="w-80 border-r border-gray-100 flex flex-col">
            <div className="p-6 border-b border-gray-50 space-y-4">
              <h1 className="text-xl font-bold text-gray-900">Messages</h1>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Search conversations..." 
                  className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-50 rounded-lg text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
              {mockChats.map((chat) => (
                <div 
                  key={chat.id}
                  onClick={() => setSelectedChat(chat)}
                  className={`p-4 flex items-center gap-3 cursor-pointer transition-all ${
                    selectedChat.id === chat.id ? 'bg-blue-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-gray-200 border-2 border-white shadow-sm flex-shrink-0" />
                    {chat.online && <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <p className="text-sm font-bold text-gray-900 truncate">{chat.name}</p>
                      <span className="text-[10px] text-gray-400 font-medium whitespace-nowrap">{chat.time}</span>
                    </div>
                    <p className={`text-xs truncate ${chat.unread > 0 ? 'text-gray-900 font-bold' : 'text-gray-500 font-medium'}`}>
                      {chat.lastMsg}
                    </p>
                  </div>
                  {chat.unread > 0 && (
                    <span className="w-5 h-5 bg-blue-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                      {chat.unread}
                    </span>
                  )}
                </div>
              ))}
            </div>
         </aside>

         {/* Chat Area */}
         <main className="flex-1 flex flex-col bg-gray-50/10">
           {/* Chat Header */}
           <div className="p-4 border-b border-gray-100 bg-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0" />
                 <div>
                    <h2 className="text-sm font-bold text-gray-900">{selectedChat.name}</h2>
                    <div className="flex items-center gap-1.5">
                       <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                       <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Online</span>
                    </div>
                 </div>
              </div>
              <div className="flex items-center gap-2">
                 <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-all"><Search className="w-5 h-5" /></button>
                 <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-all"><MoreVertical className="w-5 h-5" /></button>
              </div>
           </div>

           {/* Messages */}
           <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="flex justify-center">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-gray-100">Today</span>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0" />
                <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-gray-100 shadow-sm max-w-md">
                   <p className="text-sm text-gray-700 leading-relaxed font-sans">Hi there! Any updates on the investment timeline we discussed?</p>
                   <span className="text-[9px] text-gray-400 font-bold block mt-1">10:42 AM</span>
                </div>
              </div>

              <div className="flex items-start gap-3 flex-row-reverse">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex-shrink-0" />
                <div className="bg-blue-600 p-4 rounded-2xl rounded-tr-none shadow-md max-w-md">
                   <p className="text-sm text-white leading-relaxed font-sans">Yes, Sarah. I have updated the pitch deck with the latest traction data. Sending it over to the committee now.</p>
                   <span className="text-[9px] text-blue-100 font-bold block mt-1">10:45 AM</span>
                </div>
              </div>
           </div>

           {/* Input */}
           <div className="p-4 bg-white border-t border-gray-100">
              <form 
                className="flex items-center gap-3"
                onSubmit={(e) => { e.preventDefault(); setMsg(''); }}
              >
                <button type="button" className="p-2 text-gray-400 hover:text-blue-600 transition-all cursor-pointer">
                  <Plus className="w-6 h-6" />
                </button>
                <div className="flex-1 relative">
                  <input 
                    type="text" 
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    placeholder="Type a message..." 
                    className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white transition-all text-sm font-medium"
                  />
                  <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </form>
           </div>
         </main>
       </div>
    </div>
  );
};
