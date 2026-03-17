import React from 'react';
import { motion } from 'motion/react';

export const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 cinematic-bg">
      {/* Soft gradient shapes */}
      <motion.div
        className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-[#7C3AED] mix-blend-screen filter blur-[100px] opacity-60"
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#4F46E5] mix-blend-screen filter blur-[120px] opacity-50"
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
          scale: [1, 1.5, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Abstract 3D Rings */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: '1000px' }}>
        <motion.div
          className="absolute w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full border-[2px] border-white/10"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{
            rotateX: [0, 360],
            rotateY: [0, 360],
            rotateZ: [0, 360],
          }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full border-[1px] border-white/20"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{
            rotateX: [360, 0],
            rotateY: [360, 0],
            rotateZ: [0, 360],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Floating Spheres (Glassmorphism) */}
      <motion.div
        className="absolute bottom-[20%] left-[15%] w-32 h-32 rounded-full bg-gradient-to-br from-white/20 to-transparent backdrop-blur-md border border-white/20 shadow-[0_0_30px_rgba(124,58,237,0.3)]"
        animate={{
          y: [0, -40, 0],
          x: [0, 20, 0],
          rotate: [0, 90, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[15%] left-[30%] w-16 h-16 rounded-full bg-gradient-to-br from-white/10 to-transparent backdrop-blur-sm border border-white/10 shadow-[0_0_20px_rgba(79,70,229,0.3)]"
        animate={{
          y: [0, 30, 0],
          x: [0, -20, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute bottom-[30%] right-[25%] w-24 h-24 rounded-full bg-gradient-to-br from-white/15 to-transparent backdrop-blur-md border border-white/15 shadow-[0_0_25px_rgba(124,58,237,0.4)]"
        animate={{
          y: [0, -50, 0],
          x: [0, -30, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div
        className="absolute top-[25%] right-[10%] w-40 h-40 rounded-full bg-gradient-to-br from-white/10 to-transparent backdrop-blur-md border border-white/10 shadow-[0_0_40px_rgba(79,70,229,0.2)]"
        animate={{
          y: [0, 40, 0],
          x: [0, 30, 0],
          rotate: [0, -90, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />

      {/* Subtle particle effects */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full opacity-30"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, Math.random() * -100 - 50],
            x: [0, Math.random() * 40 - 20],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
};
