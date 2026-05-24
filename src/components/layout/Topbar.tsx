import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Bell, 
  MessageSquare, 
  LayoutDashboard, 
  User, 
  LogOut,
  Briefcase
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export const Topbar = () => {
  const { user, logout } = useAuth();
  
  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  return (
    <header className="h-16 bg-white border-b border-gray-200 fixed top-0 right-0 left-64 z-10 flex items-center justify-between px-8">
      <div className="flex items-center gap-2">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-2.5 py-1 rounded-full border border-gray-150">
          Global Live Session
        </span>
      </div>

      <div className="flex items-center gap-6">
        <nav className="flex items-center gap-4 border-r border-gray-200 pr-6">
          <NavLink to="/dashboard" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600">
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/messages" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600">
            <MessageSquare className="w-4 h-4" />
            <span>Messages</span>
          </NavLink>
          <NavLink to="/notifications" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600">
            <Bell className="w-4 h-4" />
            <span>Notifications</span>
          </NavLink>
        </nav>

        <button 
          onClick={() => {
            logout();
            toast.success('Successfully logged out.');
          }}
          className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-red-600 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>

        <div className="flex items-center gap-3 ml-2">
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
            {initials}
          </div>
          <div className="hidden lg:block text-left leading-none">
            <p className="text-sm font-semibold text-gray-900 capitalize">{user?.name || 'User Name'}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{user?.role}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
