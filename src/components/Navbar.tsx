import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { Sprout, LogOut, User, Globe } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { t, i18n } = useTranslation();

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'hi' : 'en');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-stone-200 px-4 py-3 flex items-center justify-between shadow-sm">
      <Link to="/" className="flex items-center gap-2">
        <div className="bg-emerald-600 p-1.5 rounded-lg">
          <Sprout className="text-white w-6 h-6" />
        </div>
        <span className="font-bold text-xl tracking-tight text-stone-800">FarmGpt</span>
      </Link>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleLang}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-stone-200 hover:bg-stone-50 transition-colors text-sm font-medium"
        >
          <Globe className="w-4 h-4" />
          {i18n.language.toUpperCase()}
        </button>

        {user ? (
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm font-medium text-stone-600">
              <User className="w-4 h-4" />
              {user.name}
            </div>
            <button 
              onClick={logout}
              className="p-2 text-stone-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
              title={t('logout')}
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <Link to="/login" className="px-4 py-2 text-sm font-medium text-stone-600 hover:text-emerald-600">
              {t('login')}
            </Link>
            <Link to="/register" className="px-4 py-2 text-sm font-medium bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
              {t('register')}
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
