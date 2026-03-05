import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CloudSun, CloudRain, Wind, Droplets, Thermometer, MapPin, Loader2 } from 'lucide-react';
import axios from 'axios';
import { motion } from 'motion/react';

const Weather = () => {
  const { t } = useTranslation();
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async (lat: number, lon: number) => {
      try {
        const res = await axios.get(`/api/weather?lat=${lat}&lon=${lon}`);
        setWeather(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    navigator.geolocation.getCurrentPosition(
      (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude),
      () => fetchWeather(28.61, 77.20) // Default to New Delhi
    );
  }, []);

  if (loading) return (
    <div className="h-[60vh] flex flex-col items-center justify-center space-y-4">
      <Loader2 className="w-10 h-10 animate-spin text-emerald-600" />
      <p className="text-stone-500 font-medium">Fetching local weather data...</p>
    </div>
  );

  const current = weather?.current_weather;
  const daily = weather?.daily;

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">{t('weather')}</h1>
          <div className="flex items-center gap-2 text-stone-500 mt-1">
            <MapPin className="w-4 h-4" />
            <span>Current Location</span>
          </div>
        </div>
        <div className="bg-white px-4 py-2 rounded-full border border-stone-200 text-sm font-medium text-stone-600">
          Updated just now
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-[2.5rem] p-8 text-white shadow-xl shadow-emerald-200 relative overflow-hidden"
        >
          <div className="relative z-10 flex flex-col h-full justify-between min-h-[300px]">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-6xl font-bold tracking-tighter">{current?.temperature}°C</p>
                <p className="text-xl text-emerald-100 mt-2">Partly Cloudy</p>
              </div>
              <CloudSun className="w-24 h-24 text-white opacity-80" />
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/20">
              <div className="flex items-center gap-2">
                <Wind className="w-5 h-5 text-emerald-200" />
                <div>
                  <p className="text-xs text-emerald-200 uppercase font-bold tracking-wider">Wind</p>
                  <p className="font-bold">{current?.windspeed} km/h</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Droplets className="w-5 h-5 text-emerald-200" />
                <div>
                  <p className="text-xs text-emerald-200 uppercase font-bold tracking-wider">Precip</p>
                  <p className="font-bold">{daily?.precipitation_sum[0]} mm</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Thermometer className="w-5 h-5 text-emerald-200" />
                <div>
                  <p className="text-xs text-emerald-200 uppercase font-bold tracking-wider">High/Low</p>
                  <p className="font-bold">{daily?.temperature_2m_max[0]}° / {daily?.temperature_2m_min[0]}°</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Abstract background shapes */}
          <div className="absolute -right-12 -top-12 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -left-12 -bottom-12 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl"></div>
        </motion.div>

        {/* 7-Day Forecast */}
        <div className="bg-white rounded-[2.5rem] p-6 border border-stone-200 shadow-sm space-y-4">
          <h3 className="font-bold text-stone-900 px-2">7-Day Forecast</h3>
          <div className="space-y-1">
            {daily?.time.map((date: string, i: number) => (
              <div key={date} className="flex items-center justify-between p-3 rounded-2xl hover:bg-stone-50 transition-colors">
                <span className="text-sm font-medium text-stone-600 w-12">
                  {i === 0 ? 'Today' : new Date(date).toLocaleDateString('en-US', { weekday: 'short' })}
                </span>
                <div className="flex items-center gap-2">
                  {daily.precipitation_sum[i] > 0 ? <CloudRain className="w-4 h-4 text-blue-500" /> : <CloudSun className="w-4 h-4 text-orange-400" />}
                  <span className="text-xs text-stone-400">{daily.precipitation_sum[i]}mm</span>
                </div>
                <div className="flex gap-3 text-sm font-bold">
                  <span className="text-stone-900">{Math.round(daily.temperature_2m_max[i])}°</span>
                  <span className="text-stone-400">{Math.round(daily.temperature_2m_min[i])}°</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Weather;
