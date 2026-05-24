import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  Search, 
  MessageSquare, 
  Bell, 
  Handshake, 
  Settings, 
  HelpCircle,
  Clock,
  Calendar,
  Video,
  Wallet,
  Shield,
  LogOut
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export const Sidebar = () => {
  const { user, logout } = useAuth();

  // All potential nav items
  const navItems = [
    // Shared or role-conditional Dashboard
    ...(user?.role === 'investor' 
      ? [{ icon: LayoutDashboard, label: 'Investor Console', path: '/dashboard' }]
      : [{ icon: Briefcase, label: 'Entrepreneur Console', path: '/entrepreneur-dashboard' }]
    ),
    // Investor-specific views
    ...(user?.role === 'investor' 
      ? [
          { icon: Search, label: 'Browse Pitchdecks', path: '/entrepreneurs' },
          { icon: Handshake, label: 'Deals & Ventures', path: '/deals' }
        ]
      : []
    ),
    // Shared features
    { icon: Calendar, label: 'Calendar & Slots', path: '/calendar' },
    { icon: Video, label: 'Video Call Room', path: '/video-calls' },
    { icon: Clock, label: 'Documents Room', path: '/documents' },
    { icon: Wallet, label: 'FinTech Wallet', path: '/payments' },
    { icon: MessageSquare, label: 'Messages', path: '/messages' },
    { icon: Bell, label: 'Notifications', path: '/notifications' },
  ];

  const settingItems = [
    { icon: Settings, label: 'Settings', path: '/settings' },
    { icon: Shield, label: 'Security & 2FA Keys', path: '/security' },
    { icon: HelpCircle, label: 'Help & Knowledge', path: '/help' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col fixed left-0 top-0 overflow-y-auto">
      <div className="p-6 flex-grow flex flex-col">
        {/* Logo and Brand */}
        <div className="flex items-center gap-2.5 mb-8">
          <div className="bg-blue-600 p-2.5 rounded-xl shadow-md shadow-blue-500/10">
            <Briefcase className="text-white w-5 h-5" />
          </div>
          <div>
            <span className="text-lg font-extrabold text-gray-900 tracking-tight block leading-tight">Business Nexus</span>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{user?.role} portal</span>
          </div>
        </div>

        {/* Dynamic Navigation */}
        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                  isActive 
                    ? 'bg-blue-50/70 text-blue-600 font-bold shadow-sm' 
                    : 'text-gray-600 hover:bg-gray-50 font-medium'
                }`
              }
            >
              <item.icon className="w-4.5 h-4.5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Settings Group */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <h3 className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
            Configuration
          </h3>
          <nav className="space-y-1">
            {settingItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                    isActive 
                      ? 'bg-blue-50/70 text-blue-600 font-bold shadow-sm' 
                      : 'text-gray-600 hover:bg-gray-50 font-medium'
                  }`
                }
              >
                <item.icon className="w-4.5 h-4.5" />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Help Banner & Quick Profile */}
        <div className="mt-auto pt-6">
          <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-gray-150 mb-3">
            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Session Connected</p>
            <h4 className="text-xs font-bold text-gray-900 leading-tight">Private Sandbox Workspace</h4>
            <button 
              onClick={() => {
                logout();
                toast.success('Offline session cleared.');
              }}
              className="mt-3 w-full py-1.5 flex items-center justify-center gap-1.5 text-xs font-semibold text-red-600 border border-red-100 hover:bg-red-50 bg-white rounded-lg transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Disconnect
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};
