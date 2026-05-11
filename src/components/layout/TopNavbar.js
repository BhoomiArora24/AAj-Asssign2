import React from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, Bell, Search } from 'lucide-react';
import { useAuth } from '../../Context/AuthContext';

const PAGE_TITLES = {
  '/dashboard': { title: 'Dashboard', sub: 'Operations overview' },
  '/orders':    { title: 'Orders', sub: 'Manage and track orders' },
  '/shipments': { title: 'Shipments', sub: 'Shipment tracking' },
};

export default function TopNavbar({ onMenuClick }) {
  const location = useLocation();
  const { user } = useAuth();
  const page = PAGE_TITLES[location.pathname] || { title: 'Dashboard', sub: '' };

  return (
    <header className="h-14 bg-white border-b border-gray-100 flex items-center justify-between px-4 gap-4 sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="p-2 -ml-1 rounded-lg hover:bg-gray-100 text-gray-500 lg:hidden"
        >
          <Menu size={18} />
        </button>
        <div>
          <h1 className="text-sm font-bold text-gray-900 leading-none">{page.title}</h1>
          <p className="text-[11px] text-gray-400 leading-none mt-0.5 hidden sm:block">{page.sub}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="relative p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors">
          <Bell size={17} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-primary-600" />
        </button>
        <div className="flex items-center gap-2 pl-2 border-l border-gray-100">
          <div className="w-7 h-7 rounded-full bg-primary-600 flex items-center justify-center">
            <span className="text-[10px] font-bold text-white">{user?.avatar}</span>
          </div>
          <span className="text-xs font-medium text-gray-700 hidden sm:block">{user?.name}</span>
        </div>
      </div>
    </header>
  );
}
