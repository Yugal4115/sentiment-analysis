import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { GlassCard } from '../components/GlassCard';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { motion } from 'motion/react';
import { TrendingUp, Minus, TrendingDown, MessageSquareText } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend);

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

export const Analytics: React.FC = () => {
  const { t } = useLanguage();

  const mockData = [
    { id: 1, name: 'Rahul Sharma', email: 'rahul@example.com', comment: 'The new tax portal is very confusing to navigate.', sentiment: 'Negative', confidence: 92, date: '2026-03-13 10:30 AM' },
    { id: 2, name: 'Priya Patel', email: 'priya@example.com', comment: 'Excellent initiative by the government. Process was smooth.', sentiment: 'Positive', confidence: 98, date: '2026-03-13 09:15 AM' },
    { id: 3, name: 'Amit Kumar', email: 'amit@example.com', comment: 'I submitted my application but haven\'t received an update yet.', sentiment: 'Neutral', confidence: 85, date: '2026-03-12 04:45 PM' },
    { id: 4, name: 'Sneha Reddy', email: 'sneha@example.com', comment: 'The website keeps crashing when I try to upload documents.', sentiment: 'Negative', confidence: 95, date: '2026-03-12 02:20 PM' },
    { id: 5, name: 'Vikram Singh', email: 'vikram@example.com', comment: 'Very helpful customer support team. Resolved my issue quickly.', sentiment: 'Positive', confidence: 96, date: '2026-03-12 11:10 AM' },
  ];

  const totalComments = mockData.length;
  const positiveCount = mockData.filter(c => c.sentiment === 'Positive').length;
  const neutralCount = mockData.filter(c => c.sentiment === 'Neutral').length;
  const negativeCount = mockData.filter(c => c.sentiment === 'Negative').length;

  const stats = [
    { label: t('total_comments'), value: totalComments, icon: MessageSquareText, color: 'text-primary-light', bg: 'bg-primary-light/10' },
    { label: t('positive'), value: positiveCount, icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { label: t('neutral'), value: neutralCount, icon: Minus, color: 'text-amber-400', bg: 'bg-amber-400/10' },
    { label: t('negative'), value: negativeCount, icon: TrendingDown, color: 'text-rose-400', bg: 'bg-rose-400/10' },
  ];

  const pieData = {
    labels: [t('positive'), t('neutral'), t('negative')],
    datasets: [
      {
        data: [positiveCount, neutralCount, negativeCount],
        backgroundColor: [
          '#22c55e',
          '#facc15',
          '#ef4444',
        ],
        borderColor: [
          '#22c55e',
          '#facc15',
          '#ef4444',
        ],
        borderWidth: 1,
        hoverOffset: 4,
      },
    ],
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">{t('analytics')}</h1>
        <p className="text-gray-400">{t('analytics_subtitle')}</p>
      </div>

      {/* Stats Grid */}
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
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
                  <h3 className="text-3xl font-bold text-white mt-1">
                    <AnimatedNumber value={stat.value} />
                  </h3>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Pie Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <GlassCard className="p-6 flex flex-col items-center max-w-lg mx-auto hover:shadow-[0_0_30px_rgba(124,58,237,0.3)] transition-all duration-300 border border-white/10 hover:border-primary-purple/50">
            <h2 className="text-xl font-bold text-white mb-6 text-center">{t('sentiment_distribution')}</h2>
            <div className="w-[350px] h-[350px] relative">
              <Pie 
                data={pieData} 
                options={{ 
                  maintainAspectRatio: true, 
                  plugins: { 
                    legend: { 
                      position: 'bottom', 
                      labels: { color: '#fff', padding: 20, font: { size: 14 } } 
                    },
                    tooltip: {
                      callbacks: {
                        label: function(context) {
                          let label = context.label || '';
                          if (label) {
                            label += ': ';
                          }
                          if (context.parsed !== null) {
                            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
                            const percentage = Math.round((context.parsed / total) * 100);
                            label += `${context.parsed} (${percentage}%)`;
                          }
                          return label;
                        }
                      }
                    }
                  } 
                }} 
              />
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
};

