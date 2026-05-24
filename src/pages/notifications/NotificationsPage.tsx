import React from 'react';
import { mockNotifications } from '../../data/mockData';
import { 
  MessageSquare, 
  UserPlus, 
  DollarSign, 
  CheckCircle2,
  MoreVertical
} from 'lucide-react';

export const NotificationsPage = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-500">Stay updated with your network activity</p>
        </div>
        <button className="text-sm font-semibold text-gray-600 border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50 transition-all">
          Mark all as read
        </button>
      </div>

      <div className="space-y-4">
        {mockNotifications.map((notification) => (
          <div 
            key={notification.id} 
            className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4 hover:shadow-md transition-all group relative"
          >
            <div className="relative">
              <img 
                src={notification.user.avatar} 
                alt={notification.user.name} 
                className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
              />
              <span className="absolute -bottom-1 -right-1 bg-blue-600 text-white p-1 rounded-full border-2 border-white">
                {notification.type === 'message' && <MessageSquare className="w-2.5 h-2.5" />}
                {notification.type === 'connection' && <UserPlus className="w-2.5 h-2.5" />}
                {notification.type === 'interest' && <DollarSign className="w-2.5 h-2.5" />}
              </span>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-gray-900">{notification.user.name}</span>
                <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">New</span>
              </div>
              <p className="text-gray-600 text-sm leading-tight mb-2">
                {notification.action}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium font-mono">
                {notification.type === 'message' && <MessageSquare className="w-3 h-3" />}
                {notification.type === 'connection' && <UserPlus className="w-3 h-3" />}
                {notification.type === 'interest' && <DollarSign className="w-3 h-3 text-amber-500" />}
                <span>{notification.timestamp}</span>
              </div>
            </div>

            <button className="text-gray-400 hover:text-gray-600 p-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
