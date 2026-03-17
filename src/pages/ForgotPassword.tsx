import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { Mail, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = React.useState('');
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      <AnimatedBackground />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div 
          className="p-10 shadow-2xl relative overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '20px'
          }}
        >
          <div className="mb-8">
            <Link to="/login" className="inline-flex items-center text-sm text-gray-400 hover:text-white transition-colors mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t('back_to_login')}
            </Link>
            <h2 className="text-3xl font-bold text-white mb-2">{t('reset_password')}</h2>
            <p className="text-gray-400">{t('reset_instructions')}</p>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label={t('email_address')}
                type="email"
                placeholder={t('enter_email')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Mail className="w-5 h-5" />}
                required
              />
              <Button type="submit" className="w-full" size="lg">
                {t('send_reset_link')}
              </Button>
            </form>
          ) : (
            <div className="text-center p-6 bg-green-500/10 border border-green-500/50 rounded-xl">
              <p className="text-green-400 font-medium">{t('reset_link_sent')}</p>
              <p className="text-sm text-gray-300 mt-2">{t('check_email_reset')}</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
