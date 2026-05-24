import React from 'react';
import { 
  DollarSign, 
  Activity, 
  Target, 
  Calendar,
  Plus,
  Filter,
  Search,
  Eye,
  ChevronRight
} from 'lucide-react';
import { mockDeals } from '../../data/mockData';

export const DealsPage = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Investment Deals</h1>
          <p className="text-gray-500">Track and manage your investment pipeline</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm">
          <Plus className="w-5 h-5" />
          <span>Add Deal</span>
        </button>
      </div>

      {/* Deal Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Investment</p>
            <h3 className="text-xl font-bold text-gray-900">$4.3M</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-teal-50 rounded-xl text-teal-600">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Active Deals</p>
            <h3 className="text-xl font-bold text-gray-900">8</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-orange-50 rounded-xl text-orange-600">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Portfolio Companies</p>
            <h3 className="text-xl font-bold text-gray-900">12</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-gray-50 rounded-xl text-gray-600">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Closed This Month</p>
            <h3 className="text-xl font-bold text-gray-900">2</h3>
          </div>
        </div>
      </div>

      {/* Active Deals Table Container */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search deals by startup name or industry..." 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm focus:bg-white transition-all outline-none"
              />
            </div>
            <button className="p-2 text-gray-500 hover:bg-gray-50 rounded-lg border border-transparent hover:border-gray-100 transition-all">
              <Filter className="w-5 h-5" />
            </button>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto">
            {['Due Diligence', 'Term Sheet', 'Negotiation', 'Closed', 'Passed'].map(status => (
              <button key={status} className="px-3 py-1.5 text-xs font-semibold text-gray-500 hover:bg-gray-50 rounded-md whitespace-nowrap">
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-50">
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Startup</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Equity</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Stage</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Last Activity</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockDeals.map((deal) => (
                <tr key={deal.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <img src={deal.avatar} alt={deal.startupName} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <p className="text-sm font-bold text-gray-900">{deal.startupName}</p>
                        <p className="text-xs text-gray-500">{deal.industry}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{deal.amount}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{deal.equity}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold ${
                      deal.status === 'Due Diligence' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                      deal.status === 'Term Sheet' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                      deal.status === 'Negotiation' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                      'bg-gray-50 text-gray-700 border border-gray-100'
                    }`}>
                      {deal.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{deal.stage}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{deal.lastActivity}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <button className="text-sm font-bold text-gray-600 hover:text-blue-600 px-3 py-1.5 border border-gray-100 bg-white shadow-sm rounded-lg hover:shadow-md transition-all">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
