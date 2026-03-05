import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  LayoutDashboard, 
  Camera, 
  MessageSquare, 
  CloudSun, 
  TrendingUp, 
  Settings,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { t } = useTranslation();
  const { user } = useAuth();

  const menuItems = [
    { icon: LayoutDashboard, label: t('farmer_dashboard'), path: '/' },
    { icon: Camera, label: t('disease_detection'), path: '/disease' },
    { icon: MessageSquare, label: t('advisory_chat'), path: '/chat' },
    { icon: CloudSun, label: t('weather'), path: '/weather' },
    { icon: TrendingUp, label: t('market_rates'), path: '/market' },
  ];

  if (user?.role === 'admin') {
    menuItems.push({ icon: ShieldCheck, label: t('admin_panel'), path: '/admin' });
  }

  return (
    <aside className="hidden md:flex flex-col w-64 h-[calc(100vh-64px)] bg-white border-r border-stone-200 p-4 sticky top-16">
      <div className="space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
              ${isActive 
                ? 'bg-emerald-50 text-emerald-700 shadow-sm' 
                : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'}
            `}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </NavLink>
        ))}
      </div>
      
      <div className="mt-auto pt-4 border-t border-stone-100">
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-stone-600 hover:bg-stone-50 w-full transition-all">
          <Settings className="w-5 h-5" />
          Settings
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
