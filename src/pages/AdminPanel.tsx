import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../components/GlassCard';
import { Filter, Download, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { getSubmissions, AnalysisResult as ApiAnalysisResult } from '../utils/api';

export const AdminPanel: React.FC = () => {
  const { t } = useLanguage();
  const { userRole } = useAuth();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const [submissions, setSubmissions] = useState<ApiAnalysisResult[]>([]);

  useEffect(() => {
    if (userRole !== 'admin') {
      navigate('/dashboard');
    }
  }, [userRole, navigate]);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getSubmissions();
        setSubmissions(data);
      } catch (error) {
        console.error('Failed to load submissions', error);
      }
    };

    load();
    const interval = setInterval(load, 5000);
    return () => clearInterval(interval);
  }, []);

  if (userRole !== 'admin') return null;

  const filteredData = filter === 'All' ? submissions : submissions.filter(item => item.sentiment === filter);
  
  const totalComments = submissions.length;
  const positiveCount = submissions.filter(c => c.sentiment === 'Positive').length;
  const neutralCount = submissions.filter(c => c.sentiment === 'Neutral').length;
  const negativeCount = submissions.filter(c => c.sentiment === 'Negative').length;

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'Positive': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'Neutral': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'Negative': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">{t('admin_panel')}</h1>
          <p className="text-gray-400">{t('admin_panel_subtitle')}</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary-indigo hover:bg-primary-purple text-white rounded-xl transition-colors shadow-lg shadow-primary-indigo/20">
          <Download className="w-4 h-4" /> {t('export_csv')}
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: t('total_comments'), value: totalComments },
          { label: t('positive'), value: positiveCount },
          { label: t('neutral'), value: neutralCount },
          { label: t('negative'), value: negativeCount },
        ].map((stat) => (
          <GlassCard key={stat.label} className="p-6">
            <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
            <h3 className="text-3xl font-bold text-white mt-1">{stat.value}</h3>
          </GlassCard>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <GlassCard>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder={t('search_placeholder')} 
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-purple/50 transition-all"
              />
            </div>
            
            <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
              <Filter className="w-5 h-5 text-gray-400 mr-2" />
              {['All', 'Positive', 'Neutral', 'Negative'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    filter === f 
                      ? 'bg-primary-light text-primary-deep shadow-[0_0_15px_rgba(167,139,250,0.5)]' 
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  {f === 'All' ? t('all') : t(f.toLowerCase())}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-sm text-gray-400">
                  <th className="pb-4 font-medium px-4">{t('citizen_details')}</th>
                  <th className="pb-4 font-medium px-4">{t('comment')}</th>
                  <th className="pb-4 font-medium px-4">{t('sentiment')}</th>
                  <th className="pb-4 font-medium px-4">{t('confidence')}</th>
                  <th className="pb-4 font-medium px-4">{t('date_time')}</th>
                  <th className="pb-4 font-medium px-4 text-right">{t('actions')}</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {filteredData.map((item) => (
                  <tr key={item.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                    <td className="py-4 px-4">
                      <p className="text-white font-medium">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.email}</p>
                    </td>
                    <td className="py-4 px-4 text-gray-300 max-w-md">
                      <p className="truncate group-hover:whitespace-normal group-hover:break-words transition-all duration-300">{item.comment}</p>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getSentimentColor(item.sentiment)}`}>
                        {t(item.sentiment.toLowerCase())}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-gray-300">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-primary-light" style={{ width: `${item.confidence}%` }}></div>
                        </div>
                        <span className="text-xs">{item.confidence}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-gray-400 text-xs whitespace-nowrap">
                      {new Date(item.createdAt).toLocaleString()}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button className="text-primary-light hover:text-white text-xs font-medium transition-colors">{t('view_details')}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredData.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                {t('no_comments_found')}
              </div>
            )}
          </div>
          
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/10 text-sm text-gray-400">
            <p>{t('showing')} {filteredData.length} {t('of')} {submissions.length} {t('entries')}</p>
            <div className="flex gap-2">
              <button className="px-3 py-1 rounded bg-white/5 hover:bg-white/10 transition-colors disabled:opacity-50">{t('prev')}</button>
              <button className="px-3 py-1 rounded bg-primary-indigo text-white shadow-lg">1</button>
              <button className="px-3 py-1 rounded bg-white/5 hover:bg-white/10 transition-colors">2</button>
              <button className="px-3 py-1 rounded bg-white/5 hover:bg-white/10 transition-colors">{t('next')}</button>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
};
