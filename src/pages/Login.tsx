import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { LanguageSelector } from '../components/LanguageSelector';
import { Mail, Lock, CheckCircle, XCircle, ChevronDown, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AuthStatusAnimation } from '../components/AuthStatusAnimation';

// Import local images (fallbacks)
import successImg from '../assets/images/success.png';
import errorImg from '../assets/images/error.png';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loginStatus, setLoginStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    setLoginStatus('idle');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find((u: any) => u.email === email && u.password === password);

      if (user) {
        setLoginStatus('success');
        login(user.email, user.name, user.role);
        
        setTimeout(() => {
          if (user.role === 'admin') {
            navigate('/dashboard');
          } else {
            navigate('/dashboard');
          }
        }, 2000);
      } else {
        setLoginStatus('error');
        setError(t('invalid_credentials'));
        setIsLoading(false);
      }
    } catch (err) {
      setLoginStatus('error');
      setError(t('login_error'));
      setIsLoading(false);
    }
  };

  const scrollToLogin = () => {
    document.getElementById('login-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-primary-deep">
      <AnimatedBackground />

      {/* Top Navigation Bar for Login */}
      <div className="fixed top-0 left-0 right-0 h-20 z-50 flex items-center justify-end px-8">
        <LanguageSelector />
      </div>

      {/* SECTION 1 - HERO LANDING AREA */}
      <div className="h-screen flex flex-col justify-center items-center relative z-10 px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl text-center"
        >
          <motion.h1 
            initial={{ 
              opacity: 0, 
              scale: 0.95, 
              y: 0
            }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              y: [0, -5, 0],
              filter: "drop-shadow(0 0 10px rgba(255,255,255,0.3))"
            }}
            transition={{ 
              opacity: { duration: 1.2, ease: "easeOut" },
              scale: { duration: 1.2, ease: "easeOut" },
              y: { 
                duration: 4, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: 1.2
              }
            }}
            className="text-5xl md:text-7xl font-display font-black mb-8 tracking-tight hero-title"
          >
            AI-Based Sentiment<br />Analysis System
          </motion.h1>
          
          <p className="text-xl md:text-2xl text-primary-metallic font-body font-light leading-relaxed max-w-2xl mx-auto">
            Analyze public consultation comments using Artificial Intelligence and discover real sentiment insights.
          </p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer"
          onClick={scrollToLogin}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <span className="text-sm text-primary-light/80 uppercase tracking-widest mb-4 font-medium">{t('scroll_to_login')}</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-8 h-12 rounded-full border-2 border-primary-light/50 flex justify-center p-1"
          >
            <motion.div className="w-1.5 h-3 bg-primary-light rounded-full" />
          </motion.div>
          <motion.div
            animate={{ y: [0, 5, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          >
            <ChevronDown className="w-6 h-6 text-primary-light mt-2" />
          </motion.div>
        </motion.div>
      </div>

      {/* SECTION 2 - LOGIN SECTION */}
      <div id="login-section" className="min-h-screen flex items-center justify-center p-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md"
        >
          <AnimatePresence mode="wait">
          {loginStatus === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="w-full max-w-md text-center"
            >
              <div 
                className="p-10 flex flex-col items-center shadow-2xl relative overflow-hidden"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '20px',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
                }}
              >
                <motion.div
                  animate={{ 
                    y: [0, -20, 0],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  className="relative mb-6"
                >
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-emerald-500/30 blur-3xl rounded-full scale-150"></div>
                  
                  {/* 3D-Style Male Character */}
                  <div className="relative z-10 w-40 h-40 flex items-center justify-center">
                    <AuthStatusAnimation
                      status="success"
                      className="absolute inset-0"
                      fallbackSrc={successImg}
                      alt="Jogging man animation"
                    />
                  </div>
                  
                  {/* Sparkle Particles */}
                  {[...Array(15)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ 
                        opacity: [0, 1, 0], 
                        scale: [0, 1, 0],
                        y: -100 - Math.random() * 50, 
                        x: (Math.random() - 0.5) * 150 
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity, 
                        delay: i * 0.1,
                        ease: "easeOut"
                      }}
                      className="absolute top-1/2 left-1/2 w-2 h-2 rotate-45"
                      style={{ backgroundColor: ['#FACC15', '#4F46E5', '#10B981', '#FFFFFF'][i % 4] }}
                    />
                  ))}
                </motion.div>
                
                <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">
                  {t('access_granted')}
                </h2>
                <p className="text-emerald-300 font-medium mb-8">{t('welcome_platform')}</p>
                
                <Button 
                  onClick={() => navigate('/dashboard')}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white border-none shadow-lg shadow-emerald-900/20 mb-6"
                  size="lg"
                >
                  {t('continue_to_dashboard')}
                </Button>

                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2, ease: "linear" }}
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                  />
                </div>
              </div>
            </motion.div>
          ) : loginStatus === 'error' ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="w-full max-w-md text-center"
            >
              <motion.div
                animate={{ x: [-10, 10, -10, 10, 0] }}
                transition={{ duration: 0.4 }}
              >
                <div 
                  className="p-10 flex flex-col items-center shadow-2xl relative overflow-hidden"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1px solid rgba(244,63,94,0.4)',
                    borderRadius: '20px',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
                  }}
                >
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="relative mb-6"
                  >
                    {/* Red Warning Glow */}
                    <div className="absolute inset-0 bg-rose-600/30 blur-3xl rounded-full scale-150 animate-pulse"></div>
                    
                    {/* 3D-Style Female Character (Angry) */}
                    <div className="relative z-10 w-40 h-40 flex items-center justify-center">
                      <AuthStatusAnimation
                        status="error"
                        className="absolute inset-0"
                        fallbackSrc={errorImg}
                        alt="Angry woman animation"
                      />
                    </div>
                  </motion.div>
                  
                  <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">
                    {t('auth_failed')}
                  </h2>
                  <p className="text-rose-300 font-medium mb-8">{t('invalid_email_password')}</p>
                  
                  <Button 
                    onClick={() => setLoginStatus('idle')} 
                    className="w-full bg-rose-600 hover:bg-rose-500 text-white border-none shadow-lg shadow-rose-900/20"
                    size="lg"
                  >
                    {t('try_again')}
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div 
              key="form"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full max-w-md"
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
                <div className="text-center mb-10">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="mb-6 flex justify-center"
                  >
                    <img
                      src="https://picsum.photos/seed/character2/200/200"
                      alt="Character"
                      className="w-24 h-24 rounded-full border-4 border-primary-light/30 shadow-lg"
                    />
                  </motion.div>
                  <h2 className="text-3xl font-bold text-white mb-2">{t('welcome_back')}</h2>
                  <p className="text-gray-400">{t('sign_in_dashboard')}</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                  {error && (
                    <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm text-center">
                      {error}
                    </div>
                  )}

                  <Input
                    label={t('email')}
                    type="email"
                    placeholder={t('enter_email')}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    icon={<Mail className="w-5 h-5" />}
                    required
                  />

                  <Input
                    label={t('password')}
                    type="password"
                    placeholder={t('enter_password')}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    icon={<Lock className="w-5 h-5" />}
                    required
                  />

                  <div className="flex items-center justify-end text-sm">
                    <Link to="/forgot-password" className="text-primary-light hover:text-white transition-colors">
                      {t('forgot_password')}
                    </Link>
                  </div>

                  <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
                    {t('sign_in')}
                  </Button>

                  <p className="text-center text-gray-400 text-sm mt-6">
                    {t('no_account')} {' '}
                    <Link to="/register" className="text-primary-light hover:text-white font-medium transition-colors">
                      {t('create_one')}
                    </Link>
                  </p>
                </form>
              </div>
            </motion.div>
          )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

