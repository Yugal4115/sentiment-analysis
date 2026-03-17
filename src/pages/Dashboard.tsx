import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { GlassCard } from '../components/GlassCard';
import { MessageSquareText, TrendingUp, Minus, TrendingDown, Activity, Search, Filter, Send, User, Mail, Calendar, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { getSubmissions, analyzeComment, AnalysisResult as ApiAnalysisResult } from '../utils/api';
import { Languages, BrainCircuit, CheckCircle2, AlertCircle } from 'lucide-react';

// Animated Number Component
const AnimatedNumber: React.FC<{ value: number }> = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    const duration = 1500;
    const incrementTime = 30;
    const step = Math.ceil((end - start) / (duration / incrementTime));

    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setDisplayValue(end);
        clearInterval(timer);
      } else {
        setDisplayValue(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{displayValue.toLocaleString()}</span>;
};

export const Dashboard: React.FC = () => {
  const { userRole, userName, userEmail } = useAuth();
  const { t } = useLanguage();
  const [filter, setFilter] = useState('All');
  const [comment, setComment] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [submissions, setSubmissions] = useState<ApiAnalysisResult[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getSubmissions(userRole === 'admin' ? undefined : userEmail || undefined);
        setSubmissions(data);
      } catch (error) {
        console.error('Failed to load submissions', error);
      }
    };

    load();
    const interval = setInterval(load, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, [userRole, userEmail]);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setIsAnalyzing(true);

    try {
      await analyzeComment({
        name: userName || 'Anonymous',
        email: userEmail || 'anonymous@example.com',
        comment,
      });

      setComment('');
      const data = await getSubmissions(userRole === 'admin' ? undefined : userEmail || undefined);
      setSubmissions(data);
    } catch (error) {
      console.error('Analysis failed', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const filteredSubmissions = userRole === 'admin' 
    ? submissions 
    : submissions.filter(s => s.email === userEmail);

  const totalComments = filteredSubmissions.length;
  const positiveCount = filteredSubmissions.filter(c => c.sentiment === 'Positive').length;
  const neutralCount = filteredSubmissions.filter(c => c.sentiment === 'Neutral').length;
  const negativeCount = filteredSubmissions.filter(c => c.sentiment === 'Negative').length;

  const stats = [
    { label: t('total_comments'), value: totalComments, icon: MessageSquareText, color: 'text-primary-light', bg: 'bg-primary-light/10' },
    { label: t('positive'), value: positiveCount, icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { label: t('neutral'), value: neutralCount, icon: Minus, color: 'text-amber-400', bg: 'bg-amber-400/10' },
    { label: t('negative'), value: negativeCount, icon: TrendingDown, color: 'text-rose-400', bg: 'bg-rose-400/10' },
  ];

  const filteredData = filter === 'All' ? filteredSubmissions : filteredSubmissions.filter(item => item.sentiment === filter);
  const lastComment = submissions[0]; // Latest overall for Admin

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'Positive': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'Neutral': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'Negative': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  const CommentHistoryTable = () => (
    <GlassCard>
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        <h2 className="text-xl font-bold text-white">{t('recent_comments')}</h2>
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
              <th className="pb-4 font-medium px-4">{t('language_col')}</th>
              <th className="pb-4 font-medium px-4">{t('sentiment')}</th>
              <th className="pb-4 font-medium px-4">{t('confidence')}</th>
              <th className="pb-4 font-medium px-4">{t('date_time')}</th>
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
                <td className="py-4 px-4 text-gray-300">{item.language}</td>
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );

  return (
    <div className="space-y-8 font-body">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-display font-black text-white mb-2">{t('welcome_back')} {userName}</h1>
          <p className="text-primary-metallic">{t('dashboard_subtitle')}</p>
        </div>
      </motion.div>

      {/* Stats Grid - Admin Only */}
      {userRole === 'admin' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard glow className="p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-primary-gold/10`}>
                    <stat.icon className={`w-6 h-6 text-primary-gold`} />
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-primary-metallic font-medium">{stat.label}</p>
                    <h3 className="text-3xl font-display font-black text-white mt-1">
                      <AnimatedNumber value={stat.value} />
                    </h3>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}

      {userRole === 'admin' ? (
        <div className="space-y-8">
          <GlassCard>
            <h2 className="text-xl font-bold text-white mb-6">{t('last_submitted_analysis')}</h2>
            {lastComment ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  <div className="flex flex-wrap gap-6">
                    <div className="flex items-center gap-3 text-gray-300">
                      <User className="w-5 h-5 text-primary-light" />
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider">{t('name')}</p>
                        <p className="font-medium">{lastComment.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <Mail className="w-5 h-5 text-primary-light" />
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider">{t('email')}</p>
                        <p className="font-medium">{lastComment.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <Calendar className="w-5 h-5 text-primary-light" />
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider">{t('date_time')}</p>
                        <p className="font-medium">{lastComment.date}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">{t('comment')}</p>
                    <p className="text-gray-200 italic leading-relaxed">"{lastComment.comment}"</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">{t('detected_language')}</p>
                    <div className="flex items-center gap-2">
                      <Languages className="w-4 h-4 text-primary-light" />
                      <span className="font-medium text-white">{lastComment.language}</span>
                    </div>
                  </div>
                  
                  <div className={`p-4 rounded-xl border ${getSentimentColor(lastComment.sentiment)}`}>
                    <p className="text-xs opacity-70 uppercase tracking-wider mb-2">{t('sentiment_result')}</p>
                    <p className="text-xl font-bold">{t(lastComment.sentiment.toLowerCase())}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">{t('confidence_score')}</p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-primary-light" style={{ width: `${lastComment.confidence}%` }}></div>
                      </div>
                      <span className="font-bold text-white">{lastComment.confidence}%</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center opacity-50">
                <AlertCircle className="w-12 h-12 text-gray-500 mb-4" />
                <p className="text-gray-400">{t('no_comments_found')}</p>
              </div>
            )}
          </GlassCard>
          
          <CommentHistoryTable />
        </div>
      ) : (
        <div className="space-y-8">
          <GlassCard>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary-purple/20 flex items-center justify-center">
                <BrainCircuit className="w-6 h-6 text-primary-light" />
              </div>
              <h2 className="text-xl font-bold text-white">{t('new_analysis')}</h2>
            </div>
            <form onSubmit={handleAnalyze} className="space-y-4">
              <div className="relative">
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={t('enter_comment')}
                  disabled={isAnalyzing}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-purple/50 transition-all h-40 resize-none leading-relaxed"
                />
                {isAnalyzing && (
                  <div className="absolute inset-0 bg-primary-deep/60 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center">
                    <div className="relative w-16 h-16 mb-4">
                      <div className="absolute inset-0 border-4 border-white/10 rounded-full"></div>
                      <div className="absolute inset-0 border-4 border-primary-light rounded-full border-t-transparent animate-spin"></div>
                    </div>
                    <p className="text-primary-light font-medium animate-pulse">{t('analyzing')}</p>
                  </div>
                )}
              </div>
              <div className="flex justify-end">
                <Button 
                  type="submit" 
                  disabled={!comment.trim() || isAnalyzing}
                  className="px-8 py-3 flex items-center gap-3 shadow-[0_0_20px_rgba(124,58,237,0.3)]"
                >
                  {isAnalyzing ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                  {t('analyze_sentiment')}
                </Button>
              </div>
            </form>
          </GlassCard>

          <CommentHistoryTable />
        </div>
      )}
    </div>
  );
};
