import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage, LANGUAGES } from '../context/LanguageContext';
import { cn } from '../utils/cn';

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = React.useState(false);

  const currentLang = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-2 rounded-lg border border-white/10"
      >
        <Globe className="w-4 h-4 text-primary-light" />
        {t('language')} ▼
      </button>
      
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-48 glass-panel border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50">
          <div className="max-h-64 overflow-y-auto py-2">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  setLanguage(lang.code);
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full text-left px-4 py-2 text-sm transition-colors",
                  language === lang.code 
                    ? "bg-primary-purple/30 text-white" 
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                )}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
