import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { Mail, Lock, User, BrainCircuit } from 'lucide-react';
import { motion } from 'motion/react';

export const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError(t('passwords_not_match'));
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      if (users.some((u: any) => u.email === email)) {
        setError(t('email_registered'));
        return;
      }

      const role = email === 'yugalyuvaraj@gmail.com' ? 'admin' : 'user';
      
      const newUser = { name, email, password, role };
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));

      navigate('/login');
    } catch (err) {
      setError(t('register_error'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      <AnimatedBackground />

      {/* Left Side - Branding */}
      <div className="hidden lg:flex flex-1 flex-col justify-center items-center p-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl text-center"
        >
          <div className="w-24 h-24 mx-auto mb-8 rounded-3xl bg-gradient-to-br from-primary-indigo to-primary-purple flex items-center justify-center shadow-[0_0_40px_rgba(124,58,237,0.6)] border border-white/20">
            <BrainCircuit className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-primary-light to-dashboard-beige">
            {t('join_sentimai')}
          </h1>
          <p className="text-xl text-primary-light/80 font-light leading-relaxed">
            {t('join_desc')}
          </p>
        </motion.div>
      </div>

      {/* Right Side - Register Form */}
      <div className="flex-1 flex items-center justify-center p-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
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
              <h2 className="text-3xl font-bold text-white mb-2">{t('create_account')}</h2>
              <p className="text-gray-400">{t('register_start')}</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-6">
              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm text-center">
                  {error}
                </div>
              )}

              <Input
                label={t('full_name')}
                type="text"
                placeholder={t('enter_name')}
                value={name}
                onChange={(e) => setName(e.target.value)}
                icon={<User className="w-5 h-5" />}
                required
              />

              <Input
                label={t('email_address')}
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
                placeholder={t('create_password')}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={<Lock className="w-5 h-5" />}
                required
              />

              <Input
                label={t('confirm_password')}
                type="password"
                placeholder={t('confirm_password_placeholder')}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                icon={<Lock className="w-5 h-5" />}
                required
              />

              <Button type="submit" className="w-full mt-8" size="lg" isLoading={isLoading}>
                {t('register_securely')}
              </Button>

              <p className="text-center text-gray-400 text-sm mt-6">
                {t('already_have_account')} {' '}
                <Link to="/login" className="text-primary-light hover:text-white font-medium transition-colors">
                  {t('login')}
                </Link>
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
