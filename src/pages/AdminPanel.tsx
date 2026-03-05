import React, { useState, useEffect } from 'react';
import { ShieldCheck, Users, FileText, TrendingUp, AlertCircle, Loader2 } from 'lucide-react';
import axios from 'axios';

const AdminPanel = () => {
  const [stats, setStats] = useState({ users: 0, detections: 0, prices: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, we'd fetch these from an admin-only API
    // For now, we'll simulate some data
    setTimeout(() => {
      setStats({ users: 124, detections: 856, prices: 42 });
      setLoading(false);
    }, 1000);
  }, []);

  const cards = [
    { label: 'Total Users', value: stats.users, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'AI Detections', value: stats.detections, icon: FileText, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Market Records', value: stats.prices, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  if (loading) return (
    <div className="h-screen flex items-center justify-center">
      <Loader2 className="w-10 h-10 animate-spin text-emerald-600" />
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header className="flex items-center gap-3">
        <div className="bg-stone-900 p-2 rounded-xl">
          <ShieldCheck className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Admin Control Panel</h1>
          <p className="text-stone-500">Manage platform data and monitor system health.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div key={card.label} className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center gap-4">
            <div className={`${card.bg} p-3 rounded-xl`}>
              <card.icon className={`w-6 h-6 ${card.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-stone-500 uppercase tracking-wider">{card.label}</p>
              <p className="text-2xl font-bold text-stone-900">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-stone-100 flex justify-between items-center">
            <h2 className="font-bold text-stone-900">Recent AI Diagnoses</h2>
            <button className="text-sm text-emerald-600 font-bold hover:underline">View All</button>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-stone-50 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-stone-100 rounded-lg"></div>
                    <div>
                      <p className="text-sm font-bold text-stone-900">Late Blight in Potato</p>
                      <p className="text-xs text-stone-400">Farmer: Rajesh Kumar • 2 hours ago</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase rounded">Resolved</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-stone-100 flex justify-between items-center">
            <h2 className="font-bold text-stone-900">System Health</h2>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <span className="text-xs font-medium text-emerald-600 uppercase">All Systems Operational</span>
            </div>
          </div>
          <div className="p-6 space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-stone-600">Gemini API Usage</span>
                <span className="font-bold">12%</span>
              </div>
              <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-[12%]"></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-stone-600">Database Storage</span>
                <span className="font-bold">4.2 GB / 10 GB</span>
              </div>
              <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full w-[42%]"></div>
              </div>
            </div>
            <div className="p-4 bg-amber-50 rounded-xl flex gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
              <p className="text-xs text-amber-800 leading-relaxed">
                <strong>Warning:</strong> Market data for 'Rice' hasn't been updated in 24 hours. Check API connection.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminPanel;
