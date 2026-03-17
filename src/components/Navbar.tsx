import React from 'react';
import { Bell, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSelector } from './LanguageSelector';

export const Navbar: React.FC = () => {
  const { userName, userRole } = useAuth();
  const { t } = useLanguage();

  return (
    <header className="h-20 fixed top-0 right-0 left-64 glass-panel-dark border-b border-white/10 z-30 flex items-center justify-between px-8">
      <div className="flex items-center gap-4">
        {/* Left side content can go here if needed */}
      </div>

      <div className="flex items-center gap-6">
        <LanguageSelector />
        
        <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-6 border-l border-white/10">
          <div className="text-right hidden md:block">
            <p className="text-sm font-medium text-white">{userName || t('user')}</p>
            <p className="text-xs text-primary-light capitalize">{userRole ? t(userRole) : ''}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-dashboard-royal to-dashboard-deep flex items-center justify-center border border-white/10 shadow-lg">
            <User className="w-5 h-5 text-white/80" />
          </div>
        </div>
      </div>
    </header>
  );
};
