import React from 'react';
import { useLanguage, LANGUAGES } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { GlassCard } from '../components/GlassCard';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { User, Mail, Bell, Shield, Moon, Globe } from 'lucide-react';
import { motion } from 'motion/react';

export const Settings: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const { userName, userEmail, userRole } = useAuth();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">{t('settings')}</h1>
        <p className="text-gray-400">{t('settings_subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
          <GlassCard className="h-full">
            <h2 className="text-xl font-bold text-white mb-6">{t('profile_settings')}</h2>
            <div className="flex flex-col items-center mb-8">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-indigo to-primary-purple flex items-center justify-center shadow-[0_0_30px_rgba(124,58,237,0.4)] mb-4 relative group cursor-pointer">
                <User className="w-10 h-10 text-white" />
                <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs font-medium text-white">{t('change')}</span>
                </div>
              </div>
              <h3 className="text-lg font-medium text-white">{userName || t('user')}</h3>
              <p className="text-sm text-primary-light capitalize">{userRole ? t(userRole) : ''}</p>
            </div>

            <form className="space-y-5">
              <Input label={t('full_name')} defaultValue={userName || ''} icon={<User className="w-4 h-4" />} />
              {userRole !== 'admin' && (
                <Input label={t('email_address')} type="email" defaultValue={userEmail || ''} icon={<Mail className="w-4 h-4" />} disabled />
              )}
              <Button className="w-full mt-4">{t('save_changes')}</Button>
            </form>
          </GlassCard>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2 space-y-6">
          <GlassCard>
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary-light" /> {t('security')}
            </h2>
            <form className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label={t('current_password')} type="password" placeholder="••••••••" />
                <Input label={t('new_password')} type="password" placeholder="••••••••" />
              </div>
              <div className="flex justify-end">
                <Button variant="outline">{t('update_password')}</Button>
              </div>
            </form>
          </GlassCard>

          <GlassCard>
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary-light" /> {t('preferences')}
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                <div>
                  <h4 className="font-medium text-white">{t('email_notifications')}</h4>
                  <p className="text-sm text-gray-400">{t('receive_daily_summary')}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-indigo shadow-[0_0_10px_rgba(79,70,229,0.5)]"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                <div>
                  <h4 className="font-medium text-white flex items-center gap-2">
                    <Moon className="w-4 h-4 text-primary-light" /> {t('dark_mode')}
                  </h4>
                  <p className="text-sm text-gray-400">{t('cinematic_dark_theme')}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked disabled />
                  <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-purple opacity-50 cursor-not-allowed"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                <div>
                  <h4 className="font-medium text-white flex items-center gap-2">
                    <Globe className="w-4 h-4 text-primary-light" /> {t('default_language')}
                  </h4>
                  <p className="text-sm text-gray-400">{t('set_preferred_language')}</p>
                </div>
                <select 
                  className="bg-primary-deep border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary-purple/50"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
};
