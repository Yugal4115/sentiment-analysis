import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface LogoutPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const LogoutPopup: React.FC<LogoutPopupProps> = ({ isOpen, onClose, onConfirm }) => {
  const { t } = useLanguage();

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onConfirm();
      }, 2500); // Slightly longer to appreciate the bow
      return () => clearTimeout(timer);
    }
  }, [isOpen, onConfirm]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            className="w-full max-w-sm p-10 text-center shadow-2xl relative overflow-hidden"
            style={{
              background: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '24px',
              boxShadow: '0 25px 50px rgba(0,0,0,0.5)'
            }}
          >
            <motion.div
              initial={{ rotateX: 0 }}
              animate={{ rotateX: [0, 25, 25, 0] }}
              transition={{ 
                duration: 2, 
                times: [0, 0.4, 0.8, 1],
                ease: "easeInOut",
                repeat: 0
              }}
              className="relative mb-8 flex justify-center perspective-1000"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-primary-purple/40 blur-3xl rounded-full scale-150"></div>
              
              {/* 3D-Style Character (Felix) */}
              <motion.div 
                className="relative z-10 w-36 h-36 rounded-full border-4 border-primary-purple/40 shadow-[0_15px_35px_rgba(0,0,0,0.4),inset_0_-10px_20px_rgba(0,0,0,0.2),inset_0_10px_20px_rgba(255,255,255,0.4)] overflow-hidden bg-gradient-to-b from-white to-gray-100"
                style={{ transformOrigin: 'bottom center' }}
              >
                <img
                  src="https://api.dicebear.com/9.x/adventurer/svg?seed=Felix&backgroundColor=b6e3f4"
                  alt="Goodbye Mascot"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Sparkle Particles */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: [0, 1, 0], 
                    scale: [0, 1, 0],
                    y: [-20, -60 - Math.random() * 40], 
                    x: [(Math.random() - 0.5) * 40, (Math.random() - 0.5) * 120] 
                  }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity, 
                    delay: i * 0.15,
                    ease: "easeOut"
                  }}
                  className="absolute top-1/2 left-1/2 w-1.5 h-1.5 rotate-45 bg-primary-light shadow-[0_0_5px_rgba(167,139,250,0.8)]"
                />
              ))}
            </motion.div>
            
            <h2 className="text-3xl font-bold text-white mb-3 tracking-tight">{t('logging_out')}</h2>
            <div className="space-y-1">
              <p className="text-primary-light font-medium">{t('thank_you_system')}</p>
              <p className="text-gray-300">{t('see_you_soon')}</p>
            </div>

            {/* Subtle fade out overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0, 1] }}
              transition={{ duration: 2.5, times: [0, 0.8, 1] }}
              className="absolute inset-0 bg-black pointer-events-none"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
