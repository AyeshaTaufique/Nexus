import React, { useState } from 'react';
import { 
  User, 
  Shield, 
  Bell, 
  Languages, 
  Palette, 
  CreditCard,
  Camera,
  Mail,
  Lock,
  ChevronRight
} from 'lucide-react';

export const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('Profile');

  const tabs = [
    { icon: User, label: 'Profile' },
    { icon: Shield, label: 'Security' },
    { icon: Bell, label: 'Notifications' },
    { icon: Languages, label: 'Language' },
    { icon: Palette, label: 'Appearance' },
    { icon: CreditCard, label: 'Billing' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500">Manage your account preferences and settings</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Settings Navigation */}
        <aside className="w-full lg:w-64 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.label}
              onClick={() => setActiveTab(tab.label)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                activeTab === tab.label 
                  ? 'bg-blue-50 text-blue-600 font-bold shadow-sm' 
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <tab.icon className={`w-5 h-5 ${activeTab === tab.label ? 'text-blue-600' : 'text-gray-400'}`} />
                <span>{tab.label}</span>
              </div>
              {activeTab === tab.label && <ChevronRight className="w-4 h-4" />}
            </button>
          ))}
        </aside>

        {/* Settings Content */}
        <div className="flex-1 space-y-6">
          {/* Profile Section */}
          {activeTab === 'Profile' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-50">
                  <h2 className="text-lg font-bold text-gray-900 font-mono">Profile Settings</h2>
                </div>
                <div className="p-8">
                  <div className="flex flex-col md:flex-row items-center gap-8 mb-10 pb-10 border-b border-gray-50">
                    <div className="relative">
                      <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl font-bold border-4 border-white shadow-xl italic">
                        AY
                      </div>
                      <button className="absolute -bottom-1 -right-1 bg-white p-2 rounded-full border border-gray-200 shadow-md hover:bg-gray-50 transition-all">
                        <Camera className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                    <div className="space-y-2 text-center md:text-left">
                      <button className="bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-all shadow-sm">
                        Change Photo
                      </button>
                      <p className="text-xs text-gray-400 font-medium">JPG, GIF or PNG. Max size of 800K</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Full Name</label>
                      <input 
                        type="text" 
                        defaultValue="Ayesha" 
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Email</label>
                      <input 
                        type="email" 
                        defaultValue="ayeshataufique29@gmail.com" 
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Role</label>
                      <input 
                        type="text" 
                        defaultValue="Investor" 
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Location</label>
                      <input 
                        type="text" 
                        defaultValue="San Francisco, CA" 
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-sm font-bold text-gray-700">Bio</label>
                      <textarea 
                        rows={4}
                        placeholder="Tell us about yourself..."
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                      />
                    </div>
                  </div>

                  <div className="mt-10 pt-8 border-t border-gray-50 flex items-center justify-end gap-3 font-mono">
                    <button className="px-6 py-2.5 border border-gray-200 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all">
                      Cancel
                    </button>
                    <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-all shadow-sm">
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>

              {/* Security Section (Preview) */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6">
                <div className="p-6 border-b border-gray-50">
                   <h2 className="text-lg font-bold text-gray-900 font-mono">Security Settings</h2>
                </div>
                <div className="p-8 space-y-10">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="space-y-1">
                      <h3 className="font-bold text-gray-900">Two-Factor Authentication</h3>
                      <p className="text-sm text-gray-500 pr-10">Add an extra layer of security to your account </p>
                      <span className="inline-block bg-red-50 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded border border-red-100">Not Enabled</span>
                    </div>
                    <button className="bg-white border border-gray-200 px-6 py-2 rounded-lg text-sm font-bold hover:bg-gray-50 transition-all shadow-sm">
                      Enable
                    </button>
                  </div>

                  <div className="space-y-6 pt-6 border-t border-gray-50">
                     <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Change Password</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                       <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Current Password</label>
                        <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
                       </div>
                       <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">New Password</label>
                        <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
                       </div>
                       <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Confirm New Password</label>
                        <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
                       </div>
                     </div>
                     <div className="flex justify-end pt-5">
                       <button className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 transition-all font-mono">
                          Update Password
                       </button>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
