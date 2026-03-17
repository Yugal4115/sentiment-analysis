import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../components/GlassCard';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Upload, FileText, CheckCircle2, AlertCircle, Loader2, Languages, BrainCircuit } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { analyzeComment, getSubmissions, AnalysisResult as ApiAnalysisResult } from '../utils/api';

export const CommentAnalysis: React.FC = () => {
  const { t } = useLanguage();
  const { userRole, userEmail } = useAuth();
  const navigate = useNavigate();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<ApiAnalysisResult | null>(null);
  const [history, setHistory] = useState<ApiAnalysisResult[]>([]);

  useEffect(() => {
    if (userRole === 'admin') {
      navigate('/dashboard');
    }
  }, [userRole, navigate]);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const data = await getSubmissions(userRole === 'admin' ? undefined : userEmail || undefined);
        setHistory(data);
      } catch (error) {
        console.error('Failed to load history', error);
      }
    };

    loadHistory();
  }, [userRole, userEmail]);

  if (userRole === 'admin') return null;

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setIsAnalyzing(true);
    setResult(null);

    try {
      const response = await analyzeComment({
        name: name || 'Anonymous',
        email: email || 'anonymous@example.com',
        comment,
      });

      setResult(response);
      setHistory(prev => [response, ...prev].slice(0, 10));
      setComment('');
    } catch (error) {
      console.error('Analysis failed', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    setName('');
    setEmail('');
    setComment('');
    setResult(null);
  };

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
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">{t('comment_analysis')}</h1>
        <p className="text-gray-400">{t('comment_analysis_subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <GlassCard className="h-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">{t('input_data')}</h2>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-gray-300 transition-colors">
                  <Upload className="w-4 h-4" /> CSV
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-gray-300 transition-colors">
                  <FileText className="w-4 h-4" /> TXT
                </button>
              </div>
            </div>

            <form onSubmit={handleAnalyze} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label={t('name_optional')}
                  placeholder={t('citizen_name')}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <Input
                  label={t('email_optional')}
                  type="email"
                  placeholder={t('citizen_email')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">
                  {t('comment_text')}
                </label>
                <textarea
                  className="w-full h-32 bg-primary-deep/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-purple/50 focus:border-transparent transition-all duration-300 resize-none"
                  placeholder={t('paste_comment')}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                ></textarea>
              </div>

              <div className="flex gap-4 pt-2">
                <Button type="submit" className="flex-1" disabled={!comment.trim() || isAnalyzing}>
                  {isAnalyzing ? t('analyzing') : t('analyze_sentiment')}
                </Button>
                <Button type="button" variant="outline" onClick={handleClear} disabled={isAnalyzing}>
                  {t('clear_input')}
                </Button>
              </div>
            </form>
          </GlassCard>
        </motion.div>

        {/* Result Section */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <GlassCard className="h-full min-h-[400px] flex flex-col relative overflow-hidden">
            <h2 className="text-xl font-bold text-white mb-6">{t('analysis_result')}</h2>
            
            <AnimatePresence mode="wait">
              {isAnalyzing ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 flex flex-col items-center justify-center text-center"
                >
                  <div className="relative w-24 h-24 mb-6">
                    <div className="absolute inset-0 border-4 border-white/10 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-primary-light rounded-full border-t-transparent animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <BrainCircuit className="w-8 h-8 text-primary-light animate-pulse" />
                    </div>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">{t('savira_analyzing')}</h3>
                  <p className="text-sm text-gray-400">{t('detecting_language')}</p>
                  
                  {/* Fake progress bar */}
                  <div className="w-64 h-1.5 bg-white/10 rounded-full mt-6 overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-primary-indigo to-primary-light"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2.5, ease: "easeInOut" }}
                    />
                  </div>
                </motion.div>
              ) : result ? (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex-1 flex flex-col"
                >
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <p className="text-xs text-gray-400 mb-1">{t('detected_language')}</p>
                      <div className="flex items-center gap-2">
                        <Languages className="w-4 h-4 text-primary-light" />
                        <span className="font-medium text-white">{t(result.language.toLowerCase())}</span>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <p className="text-xs text-gray-400 mb-1">{t('confidence_score')}</p>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span className="font-medium text-white">{result.confidence}%</span>
                      </div>
                    </div>
                  </div>

                  <div className={`p-6 rounded-2xl border ${getSentimentColor(result.sentiment)} mb-6 flex-1 flex flex-col justify-center items-center text-center`}>
                    <h3 className="text-4xl font-bold mb-2">{t(result.sentiment.toLowerCase())}</h3>
                    <p className="text-sm opacity-80">{t('overall_sentiment')}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-black/20 border border-white/5">
                    <p className="text-xs text-gray-400 mb-2">{t('original_text')}</p>
                    <p className="text-sm text-gray-200 italic">"{result.comment}"</p>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex-1 flex flex-col items-center justify-center text-center opacity-50"
                >
                  <AlertCircle className="w-16 h-16 text-gray-500 mb-4" />
                  <p className="text-gray-400">{t('enter_comment')}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        </motion.div>
      </div>

      {/* History Table */}
      {history.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <GlassCard>
            <h2 className="text-xl font-bold text-white mb-6">{t('recent_analysis_history')}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-sm text-gray-400">
                    <th className="pb-3 font-medium">{t('name_email')}</th>
                    <th className="pb-3 font-medium">{t('comment_snippet')}</th>
                    <th className="pb-3 font-medium">{t('language_col')}</th>
                    <th className="pb-3 font-medium">{t('sentiment')}</th>
                    <th className="pb-3 font-medium">{t('confidence')}</th>
                    <th className="pb-3 font-medium">{t('time')}</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {history.map((item) => (
                    <tr key={item.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-4">
                        <p className="text-white font-medium">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.email}</p>
                      </td>
                      <td className="py-4 text-gray-300 max-w-xs truncate pr-4">
                        {item.comment}
                      </td>
                      <td className="py-4 text-gray-300">{t(item.language.toLowerCase())}</td>
                      <td className="py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getSentimentColor(item.sentiment)}`}>
                          {t(item.sentiment.toLowerCase())}
                        </span>
                      </td>
                      <td className="py-4 text-gray-300">{item.confidence}%</td>
                      <td className="py-4 text-gray-400 text-xs">
                        {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </motion.div>
      )}
    </div>
  );
};
