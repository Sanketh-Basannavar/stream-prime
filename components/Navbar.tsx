import React from 'react';
import { Search, Bell, User, Menu, Play } from 'lucide-react';
import { View } from '../types';

interface NavbarProps {
  onSearch: (query: string) => void;
  onMenuToggle: () => void;
  currentView: View;
  onNavigate: (view: View) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onSearch, onMenuToggle, currentView, onNavigate }) => {
  const getLinkClass = (view: View) => {
    const baseClass = "hover:text-white transition-colors cursor-pointer";
    return currentView === view ? "text-white border-b-2 border-white pb-1 font-bold" : `text-gray-300 ${baseClass}`;
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#0f171e] text-[#f2f4f8] px-4 md:px-8 py-3 flex items-center justify-between shadow-lg">
      <div className="flex items-center gap-6">
        <button className="md:hidden" onClick={onMenuToggle}>
          <Menu className="w-6 h-6" />
        </button>
        <div 
          className="flex items-center gap-1 font-bold text-xl tracking-tight cursor-pointer"
          onClick={() => onNavigate('home')}
        >
            <div className="bg-[#00a8e1] p-1 rounded-sm text-white">
                <Play className="w-4 h-4 fill-white" />
            </div>
            <span>stream <span className="text-[#00a8e1]">prime</span></span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <button className={getLinkClass('home')} onClick={() => onNavigate('home')}>Home</button>
          <button className={getLinkClass('store')} onClick={() => onNavigate('store')}>Store</button>
          <button className={getLinkClass('live')} onClick={() => onNavigate('live')}>Live TV</button>
          <button className={getLinkClass('categories')} onClick={() => onNavigate('categories')}>Categories</button>
          <button className={getLinkClass('mystuff')} onClick={() => onNavigate('mystuff')}>My Stuff</button>
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <div className="hidden md:block relative">
          <input
            type="text"
            placeholder="Search"
            className="bg-[#19232c] border border-gray-700 rounded-md px-4 py-1.5 pl-10 w-64 text-sm focus:outline-none focus:border-[#00a8e1] focus:ring-1 focus:ring-[#00a8e1] transition-all"
            onChange={(e) => onSearch(e.target.value)}
          />
          <Search className="absolute left-3 top-2 w-4 h-4 text-gray-400" />
        </div>
        <Search className="md:hidden w-6 h-6" />
        <Bell className="w-6 h-6 text-gray-300 hover:text-white cursor-pointer" />
        <div className="w-8 h-8 rounded-full bg-[#1b2530] flex items-center justify-center border border-gray-600 cursor-pointer" onClick={() => onNavigate('mystuff')}>
          <User className="w-5 h-5 text-gray-400" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;