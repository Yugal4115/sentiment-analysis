import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, MessageSquareText, BarChart3, ShieldCheck, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../utils/cn';
import { LogoutPopup } from './LogoutPopup';

export const Sidebar: React.FC = () => {
  const { userRole, logout } = useAuth();
  const { t } = useLanguage();
  const [isLogoutPopupOpen, setIsLogoutPopupOpen] = useState(false);

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: t('dashboard'), roles: ['user', 'admin'] },
    { path: '/analysis', icon: MessageSquareText, label: t('comment_analysis'), roles: ['user'] },
    { path: '/analytics', icon: BarChart3, label: t('analytics'), roles: ['user', 'admin'] },
    { path: '/admin', icon: ShieldCheck, label: t('admin_panel'), roles: ['admin'] },
    { path: '/settings', icon: Settings, label: t('settings'), roles: ['user', 'admin'] },
  ];

  const filteredItems = navItems.filter(item => userRole && item.roles.includes(userRole));

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 glass-panel-dark border-r border-white/10 flex flex-col z-40">
      <div className="p-6 flex items-center gap-3 border-b border-white/5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-indigo to-primary-purple flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.5)]">
          <MessageSquareText className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-primary-light">
            {t('sentimai')}
          </h1>
          <p className="text-[10px] text-primary-light/70 uppercase tracking-wider">{t('intelligence_platform')}</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
        {filteredItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden',
              isActive 
                ? 'bg-primary-purple/20 text-white border border-primary-purple/30 shadow-[inset_0_0_20px_rgba(124,58,237,0.1)]' 
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            )}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-light shadow-[0_0_10px_rgba(167,139,250,0.8)]"></div>
                )}
                <item.icon className={cn("w-5 h-5 transition-colors", isActive ? "text-primary-light" : "group-hover:text-primary-light")} />
                <span className="font-medium">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <button
          onClick={() => setIsLogoutPopupOpen(true)}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300 border border-transparent hover:border-red-500/20"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">{t('logout')}</span>
        </button>
      </div>
      <LogoutPopup 
        isOpen={isLogoutPopupOpen} 
        onClose={() => setIsLogoutPopupOpen(false)} 
        onConfirm={logout} 
      />
    </aside>
  );
};

