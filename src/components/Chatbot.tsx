import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, Battery, AlertTriangle, Package, Search, Truck, Activity, Info, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { cn } from '../utils/cn';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

const SaviraAvatar = ({ className, isIdle = true }: { className?: string; isIdle?: boolean }) => (
  <motion.div 
    animate={isIdle ? { y: [0, -4, 0] } : {}}
    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    className={cn("relative", className)}
  >
    <div className="absolute inset-0 bg-primary-purple/30 blur-xl rounded-full scale-110"></div>
    <div className="relative z-10 w-full h-full rounded-full border-2 border-white/30 shadow-[0_5px_15px_rgba(0,0,0,0.3)] overflow-hidden bg-gradient-to-b from-white to-gray-100">
      <img
        src="https://api.dicebear.com/9.x/adventurer/svg?seed=Savira&backgroundColor=b6e3f4&flip=true"
        alt="Savira"
        className="w-full h-full object-cover"
      />
    </div>
    {/* Animated Sparkles */}
    <motion.div
      animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute -top-1 -right-1 text-primary-gold"
    >
      <Sparkles className="w-4 h-4" />
    </motion.div>
  </motion.div>
);

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  isAlert?: boolean;
}

export const Chatbot: React.FC = () => {
  const { t } = useLanguage();
  const { userRole } = useAuth();
  
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Initialize greeting and alerts
  useEffect(() => {
    if (messages.length === 0) {
      const greeting = userRole === 'admin' ? t('savira_greeting_admin') : t('savira_greeting_user');
      const initialMessages: Message[] = [
        {
          id: '1',
          text: greeting,
          sender: 'bot',
          timestamp: new Date()
        }
      ];

      if (userRole === 'admin') {
        // Add initial alerts for admin
        initialMessages.push({
          id: 'alert-1',
          text: `⚠️ ${t('bot_battery_low')}: Bot B05 (12%)`,
          sender: 'bot',
          timestamp: new Date(),
          isAlert: true
        });
      }

      setMessages(initialMessages);
    }
  }, [userRole, t]);

  const handleSend = async (e?: React.FormEvent, textOverride?: string) => {
    if (e) e.preventDefault();
    const messageText = textOverride || input;
    if (!messageText.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textOverride) setInput('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const systemInstruction = userRole === 'admin' 
        ? "You are Savira, an intelligent system assistant for SmartTrans. Help admins monitor bot status, deliveries, analytics, and system alerts. You have access to system data: Bot B12 is delivering STX-2026-00123 (6 mins away), Bot B05 has low battery (12%), Bot B08 is offline. There are 12 active deliveries and 4 idle bots. Products available: Smart Drone, Eco Bot, Transporter X. Be accurate, professional, and helpful. If asked about specific bots or status, provide these details."
        : "You are Savira, a friendly 3D animated female assistant for SmartTrans. You are a shopping and delivery guide. Help users with product search, order tracking, delivery status, and general questions. Be friendly, helpful, and conversational. Guide users step-by-step. Example: 'I can help you track your order or find products.'";

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: messageText,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text || "I'm sorry, I'm having trouble connecting right now.",
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error("Savira Error:", error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm sorry, I encountered an error. Please try again later.",
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickActions = userRole === 'admin' 
    ? [
        { label: t('bot_status'), icon: Bot, action: () => handleSend(undefined, "Show me the status of all bots.") },
        { label: t('active_deliveries'), icon: Truck, action: () => handleSend(undefined, "How many active deliveries are running?") },
        { label: t('system_alerts'), icon: AlertTriangle, action: () => handleSend(undefined, "Show me all current system alerts.") },
      ]
    : [
        { label: t('track_order'), icon: Search, action: () => handleSend(undefined, "Where is my delivery bot?") },
        { label: t('find_products'), icon: Package, action: () => handleSend(undefined, "What products are available?") },
        { label: t('delivery_status'), icon: Truck, action: () => handleSend(undefined, "How long will delivery take?") },
      ];

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="mb-6 w-80 sm:w-96 glass-panel-dark border border-white/10 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-indigo via-primary-purple to-primary-indigo p-5 flex items-center justify-between relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="flex items-center gap-4 relative z-10">
                <SaviraAvatar className="w-12 h-12" isIdle={false} />
                <div>
                  <h3 className="font-black text-white text-lg tracking-tight">Savira</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                    <p className="text-xs text-white/70 font-medium uppercase tracking-widest">{t('ai_assistant')}</p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/80 hover:text-white relative z-10"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Messages */}
            <div className="h-[400px] p-5 overflow-y-auto flex flex-col gap-5 bg-primary-deep/40 backdrop-blur-md scrollbar-hide">
              {messages.map((msg) => (
                <motion.div 
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex gap-3 max-w-[85%]",
                    msg.sender === 'user' ? "self-end flex-row-reverse" : "self-start"
                  )}
                >
                  {msg.sender === 'bot' && (
                    <div className="flex-shrink-0 mt-1">
                      <SaviraAvatar className="w-8 h-8" />
                    </div>
                  )}
                  <div 
                    className={cn(
                      "rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-lg",
                      msg.sender === 'user' 
                        ? "bg-primary-indigo text-white rounded-tr-none border border-white/10" 
                        : msg.isAlert 
                          ? "bg-rose-500/20 text-rose-200 border border-rose-500/30 rounded-tl-none font-medium"
                          : "bg-white/10 text-gray-100 rounded-tl-none border border-white/5 backdrop-blur-sm"
                    )}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex gap-3 self-start">
                  <div className="flex-shrink-0">
                    <SaviraAvatar className="w-8 h-8" />
                  </div>
                  <div className="bg-white/10 rounded-2xl px-4 py-3 border border-white/5 flex gap-1 items-center">
                    <div className="w-1.5 h-1.5 bg-primary-light rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-primary-light rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-primary-light rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="px-5 py-3 bg-primary-deep/60 flex gap-2 overflow-x-auto scrollbar-hide border-t border-white/5">
              {quickActions.map((action, i) => (
                <button
                  key={i}
                  onClick={action.action}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 whitespace-nowrap transition-all hover:scale-105 active:scale-95"
                >
                  <action.icon className="w-3.5 h-3.5 text-primary-light" />
                  {action.label}
                </button>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 border-t border-white/10 bg-primary-deep/80 flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('ask_savira_placeholder')}
                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-purple/50 transition-all"
              />
              <button 
                type="submit"
                disabled={!input.trim() || isTyping}
                className="w-10 h-10 flex items-center justify-center bg-primary-purple hover:bg-primary-indigo text-white rounded-2xl transition-all shadow-lg hover:shadow-primary-purple/40 disabled:opacity-50 disabled:cursor-not-allowed active:scale-90"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-4 bg-gradient-to-r from-primary-indigo to-primary-purple p-1.5 pr-8 rounded-full shadow-[0_10px_30px_rgba(124,58,237,0.4)] hover:shadow-[0_15px_40px_rgba(124,58,237,0.6)] transition-all duration-300 border border-white/20 group relative"
      >
        <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform duration-300 overflow-hidden border border-white/30">
          <SaviraAvatar className="w-full h-full" isIdle={!isOpen} />
        </div>
        <div className="flex flex-col items-start">
          <span className="font-black text-white tracking-tight text-lg leading-none mb-1">Savira</span>
          <span className="text-[10px] text-white/60 font-bold uppercase tracking-widest">{t('ask_savira')}</span>
        </div>
        
        {/* Notification Badge for Admin */}
        {userRole === 'admin' && !isOpen && (
          <div className="absolute -top-1 -left-1 w-5 h-5 bg-rose-500 border-2 border-primary-deep rounded-full flex items-center justify-center animate-bounce">
            <span className="text-[10px] font-bold text-white">1</span>
          </div>
        )}
      </motion.button>
    </div>
  );
};
