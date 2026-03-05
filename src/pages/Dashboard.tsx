import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { 
  CloudSun, 
  TrendingUp, 
  AlertTriangle, 
  ArrowRight,
  Sprout,
  Droplets,
  Thermometer
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { t } = useTranslation();

  const stats = [
    { label: 'Soil Moisture', value: '42%', icon: Droplets, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Temperature', value: '28°C', icon: Thermometer, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Crop Health', value: 'Good', icon: Sprout, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-stone-900">{t('welcome')}</h1>
        <p className="text-stone-500 mt-1">Here's what's happening on your farm today.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label} 
            className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center gap-4"
          >
            <div className={`${stat.bg} p-3 rounded-xl`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-stone-500 uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-bold text-stone-900">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Actions */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link to="/disease" className="group bg-emerald-600 p-6 rounded-2xl text-white hover:bg-emerald-700 transition-all shadow-md shadow-emerald-200">
              <Camera className="w-8 h-8 mb-4" />
              <h3 className="font-bold text-lg">{t('disease_detection')}</h3>
              <p className="text-emerald-100 text-sm mt-1">Upload photos to identify plant issues instantly.</p>
              <ArrowRight className="w-5 h-5 mt-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/chat" className="group bg-stone-800 p-6 rounded-2xl text-white hover:bg-stone-900 transition-all shadow-md shadow-stone-200">
              <MessageSquare className="w-8 h-8 mb-4" />
              <h3 className="font-bold text-lg">{t('advisory_chat')}</h3>
              <p className="text-stone-400 text-sm mt-1">Get expert farming advice from our AI assistant.</p>
              <ArrowRight className="w-5 h-5 mt-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>

        {/* Alerts & Weather */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Recent Alerts</h2>
          <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
            <div className="p-4 border-b border-stone-100 flex items-center gap-3 bg-amber-50">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <span className="text-sm font-medium text-amber-900">Heavy rain expected in 48 hours. Secure your harvest.</span>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CloudSun className="w-10 h-10 text-stone-400" />
                  <div>
                    <p className="text-2xl font-bold">28°C</p>
                    <p className="text-sm text-stone-500">Partly Cloudy • New Delhi</p>
                  </div>
                </div>
                <Link to="/weather" className="text-emerald-600 font-medium text-sm hover:underline">Full Forecast</Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

import { Camera, MessageSquare } from 'lucide-react';

export default Dashboard;
