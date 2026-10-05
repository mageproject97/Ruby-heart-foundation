import React, { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const FloatingActions: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showWhatsAppTooltip, setShowWhatsAppTooltip] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 350);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    // Standard international WhatsApp link format with welcoming non-profit inquiry message
    const phone = '2348007829432'; // Placeholder Nigerian number
    const message = encodeURIComponent(
      "Hello Ruby's Heart Foundation! I would love to learn more about how I can support or partner with your humanitarian programs."
    );
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            onClick={scrollToTop}
            className="pointer-events-auto p-3 rounded-full bg-[#FFF9F2] text-[#6B1425] border border-[#6B1425]/20 shadow-lg hover:bg-[#6B1425] hover:text-[#FFF9F2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1425]"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp / Contact Action */}
      <div className="relative pointer-events-auto flex items-center">
        <AnimatePresence>
          {showWhatsAppTooltip && (
            <motion.div
              initial={{ opacity: 0, x: 10, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, scale: 0.95 }}
              className="absolute right-16 bottom-1 bg-[#FFF9F2] text-[#3A2A2D] p-3.5 rounded-2xl shadow-xl border border-[#6B1425]/15 w-64 text-xs select-none"
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <span className="font-semibold text-[#6B1425]">
                  Chat with our Support Team
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowWhatsAppTooltip(false);
                  }}
                  className="text-[#3A2A2D]/60 hover:text-[#6B1425]"
                  aria-label="Close tooltip"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[#3A2A2D]/80 leading-normal">
                Have questions about donations, volunteering, or partnerships? We are here to help.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={openWhatsApp}
          onMouseEnter={() => setShowWhatsAppTooltip(true)}
          className="p-3.5 rounded-full bg-[#6B1425] text-[#FFF9F2] shadow-xl hover:bg-[#4A0E1A] hover:scale-105 active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6B1425] group relative"
          aria-label="Chat with Ruby's Heart Foundation on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 fill-current group-hover:scale-110 transition-transform" />
          {/* Subtle heartbeat badge indicator */}
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#B5485D] rounded-full border-2 border-[#FBF1E6] animate-pulse" />
        </button>
      </div>
    </div>
  );
};

export default FloatingActions;
