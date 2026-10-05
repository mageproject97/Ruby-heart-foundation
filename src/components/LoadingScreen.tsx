import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import RubyLogo from './RubyLogo';

interface LoadingScreenProps {
  onFinish?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onFinish }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onFinish) onFinish();
    }, 1500);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FBF1E6] select-none cursor-pointer"
          onClick={() => {
            setIsVisible(false);
            if (onFinish) onFinish();
          }}
          role="status"
          aria-label="Loading Ruby's Heart Foundation"
        >
          {/* Subtle radiating glow */}
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#B5485D]/10 blur-3xl pointer-events-none" />

          {/* Heartbeat pulse container */}
          <div className="relative z-10 flex flex-col items-center px-4 animate-heartbeat">
            <RubyLogo variant="burgundy" layout="full" className="max-w-[280px] sm:max-w-[340px]" />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex items-center gap-2 text-xs font-medium tracking-[0.25em] uppercase text-[#6B1425]/70"
          >
            <span>Compassion</span>
            <span>•</span>
            <span>Care</span>
            <span>•</span>
            <span>Impact</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
