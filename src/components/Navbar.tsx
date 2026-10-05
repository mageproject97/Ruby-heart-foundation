import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Heart, Sparkles } from 'lucide-react';
import RubyLogo from './RubyLogo';

export type PageId = 'home' | 'about' | 'blog' | 'involved';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenDonateModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenDonateModal,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 24) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About & Programs' },
    { id: 'blog', label: 'Stories & Blog' },
    { id: 'involved', label: 'Get Involved' },
  ];

  const handleLinkClick = (pageId: PageId) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FBF1E6]/95 backdrop-blur-md shadow-sm border-b border-[#6B1425]/10 py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Zone 1: Brand Logo */}
            <button
              onClick={() => handleLinkClick('home')}
              className="flex items-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1425] rounded-lg transition-transform hover:scale-[1.02]"
              aria-label="Ruby's Heart Foundation Home"
            >
              <RubyLogo
                variant="burgundy"
                layout="horizontal"
                size={scrolled ? 'sm' : 'md'}
                className="transition-all duration-300"
              />
            </button>

            {/* Zone 2: Navigation Links (Desktop) */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive = currentPage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className={`relative py-1 text-sm sm:text-base font-medium tracking-wide transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1425] rounded ${
                      isActive
                        ? 'text-[#6B1425] font-semibold'
                        : 'text-[#3A2A2D]/85 hover:text-[#6B1425]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="navUnderline"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#6B1425] rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Primary Action & Mobile Menu Toggle */}
            <div className="flex items-center gap-3">
              {/* Pulse Heart Donate CTA Button */}
              <button
                onClick={onOpenDonateModal}
                className="group relative inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full bg-[#6B1425] hover:bg-[#4A0E1A] text-[#FFF9F2] text-sm font-semibold tracking-wider transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6B1425]"
                aria-label="Open donation options"
              >
                <Heart className="w-4 h-4 text-[#FBF1E6] fill-current animate-pulse group-hover:scale-110 transition-transform" />
                <span>Donate</span>
                <span className="hidden sm:inline">Now</span>
              </button>

              {/* Mobile Hamburger Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-[#6B1425] hover:bg-[#6B1425]/10 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1425]"
                aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Navigation Menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-xs bg-[#FBF1E6] shadow-2xl p-6 flex flex-col justify-between md:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#6B1425]/10">
                  <RubyLogo variant="burgundy" layout="horizontal" size="sm" />
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-[#6B1425] hover:bg-[#6B1425]/10 rounded-full"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="py-6 flex flex-col gap-4">
                  {navLinks.map((link) => {
                    const isActive = currentPage === link.id;
                    return (
                      <button
                        key={link.id}
                        onClick={() => handleLinkClick(link.id)}
                        className={`text-left text-lg font-medium py-3 px-4 rounded-xl transition-all ${
                          isActive
                            ? 'bg-[#6B1425] text-[#FFF9F2] font-semibold'
                            : 'text-[#3A2A2D] hover:bg-[#6B1425]/10'
                        }`}
                      >
                        {link.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Drawer Bottom Section */}
              <div className="pt-6 border-t border-[#6B1425]/10 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenDonateModal();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#6B1425] text-[#FFF9F2] font-semibold shadow-md active:scale-95"
                >
                  <Heart className="w-5 h-5 fill-current animate-pulse text-[#FBF1E6]" />
                  <span>Donate Today</span>
                </button>
                <p className="text-center text-xs text-[#3A2A2D]/60 tracking-wider">
                  Compassion • Care • Impact
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
