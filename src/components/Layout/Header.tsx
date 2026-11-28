import React from 'react';
import { Menu, Bell, Search, Sparkles, ShieldCheck } from 'lucide-react';
import { UserProfile, AppSettings } from '../../types/erp';

interface HeaderProps {
  setIsOpen: (open: boolean) => void;
  currentUser: UserProfile;
  activeTitle: string;
  appSettings: AppSettings;
}

export const Header: React.FC<HeaderProps> = ({ setIsOpen, currentUser, activeTitle, appSettings }) => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-30 border-b border-pink-100 px-4 lg:px-8 py-3.5 flex items-center justify-between shadow-xs">
      <div className="flex items-center space-x-3">
        <button 
          onClick={() => setIsOpen(true)}
          className="p-2 rounded-xl text-pink-700 hover:bg-pink-50 lg:hidden transition"
          aria-label="Mở menu"
        >
          <Menu size={22} />
        </button>
        <div>
          <h2 className="text-lg lg:text-xl font-bold text-pink-950 flex items-center space-x-2">
            <span>{activeTitle}</span>
          </h2>
          <p className="text-xs text-gray-500 hidden sm:block">Hệ thống quản trị doanh nghiệp chuyên sâu dinh dưỡng & giảm cân</p>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <div className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-xs font-semibold border border-emerald-200">
          <ShieldCheck size={14} />
          <span>Firebase & GAS Đã Kết Nối</span>
        </div>

        <div className="flex items-center space-x-2 pl-2 border-l border-pink-100">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-pink-600 to-rose-400 text-white font-bold flex items-center justify-center shadow-sm">
            {currentUser.full_name.charAt(0)}
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-xs font-bold text-gray-800 leading-tight">{currentUser.full_name}</p>
            <span className="text-[10px] text-pink-600 font-medium bg-pink-50 px-1.5 py-0.5 rounded">
              {currentUser.role.toUpperCase()}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
