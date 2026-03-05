import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Camera, Upload, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import axios from 'axios';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';

const DiseaseDetection = () => {
  const { t } = useTranslation();
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!image) return;
    setLoading(true);
    setError(null);
    try {
      const res = await axios.post('/api/ai/detect-disease', { image });
      setResult(res.data.diagnosis);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-stone-900">{t('disease_detection')}</h1>
        <p className="text-stone-500">Upload a clear photo of the affected plant part for instant AI diagnosis.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`
              relative aspect-square rounded-3xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden
              ${image ? 'border-emerald-500 bg-emerald-50' : 'border-stone-300 hover:border-emerald-400 hover:bg-stone-50'}
            `}
          >
            {image ? (
              <img src={image} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <>
                <div className="bg-stone-100 p-4 rounded-full mb-4">
                  <Camera className="w-8 h-8 text-stone-400" />
                </div>
                <p className="font-medium text-stone-600">{t('upload_image')}</p>
                <p className="text-xs text-stone-400 mt-1">JPG, PNG up to 10MB</p>
              </>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*" 
            />
          </div>

          <button
            disabled={!image || loading}
            onClick={analyzeImage}
            className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                {t('analyzing')}
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                Analyze Now
              </>
            )}
          </button>
        </div>

        <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-sm min-h-[400px]">
          <AnimatePresence mode="wait">
            {error && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="flex items-start gap-3 p-4 bg-red-50 text-red-700 rounded-xl"
              >
                <AlertCircle className="w-5 h-5 mt-0.5" />
                <p className="text-sm font-medium">{error}</p>
              </motion.div>
            )}

            {result ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="prose prose-stone prose-sm max-w-none"
              >
                <h3 className="text-xl font-bold text-stone-900 mb-4 border-b pb-2">Diagnosis & Treatment</h3>
                <div className="markdown-body">
                  <Markdown>{result}</Markdown>
                </div>
              </motion.div>
            ) : !loading && (
              <div className="h-full flex flex-col items-center justify-center text-stone-400 text-center p-8">
                <div className="bg-stone-50 p-6 rounded-full mb-4">
                  <Upload className="w-12 h-12 opacity-20" />
                </div>
                <p className="text-sm">Results will appear here after analysis.</p>
              </div>
            )}

            {loading && (
              <div className="h-full flex flex-col items-center justify-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-emerald-100 rounded-full"></div>
                  <div className="absolute top-0 left-0 w-16 h-16 border-4 border-emerald-600 rounded-full border-t-transparent animate-spin"></div>
                </div>
                <p className="text-stone-500 font-medium animate-pulse">Scanning plant patterns...</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default DiseaseDetection;
