import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TrendingUp, MapPin, ArrowUpRight, ArrowDownRight, Search, Loader2 } from 'lucide-react';
import axios from 'axios';
import { motion } from 'motion/react';

const Market = () => {
  const { t } = useTranslation();
  const [prices, setPrices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const res = await axios.get('/api/market');
        setPrices(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPrices();
  }, []);

  const filteredPrices = prices.filter(p => 
    p.crop_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">{t('market_rates')}</h1>
          <p className="text-stone-500 mt-1">Live updates from major agricultural hubs.</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input 
            type="text" 
            placeholder="Search crop or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm"
          />
        </div>
      </header>

      {loading ? (
        <div className="h-[40vh] flex flex-col items-center justify-center space-y-4">
          <Loader2 className="w-10 h-10 animate-spin text-emerald-600" />
          <p className="text-stone-500">Loading market data...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrices.map((item, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              key={item.id} 
              className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="bg-stone-50 p-2 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                  <ArrowUpRight className="w-3 h-3" />
                  +2.5%
                </div>
              </div>
              
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-stone-900">{item.crop_name}</h3>
                <div className="flex items-center gap-1.5 text-stone-500 text-sm">
                  <MapPin className="w-3.5 h-3.5" />
                  {item.location}
                </div>
              </div>

              <div className="mt-6 flex items-end justify-between">
                <div>
                  <p className="text-2xl font-black text-stone-900">₹{item.price}</p>
                  <p className="text-xs text-stone-400 font-medium uppercase tracking-wider">Per {item.unit}</p>
                </div>
                <button className="text-sm font-bold text-emerald-600 hover:underline">View History</button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Market;
