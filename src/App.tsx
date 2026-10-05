/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar, { PageId } from './components/Navbar';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import FloatingActions from './components/FloatingActions';
import DonationModal from './components/DonationModal';
import HomePage from './pages/HomePage';
import AboutProgramsPage from './pages/AboutProgramsPage';
import BlogPage from './pages/BlogPage';
import GetInvolvedPage from './pages/GetInvolvedPage';
import { BlogProvider } from './context/BlogContext';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <BlogProvider>
      <div className="min-h-screen flex flex-col bg-[#FBF1E6] text-[#3A2A2D]">
        {/* Initial 1.5s Loading screen with heartbeat pulse */}
        <LoadingScreen />

        {/* Sticky Navbar with scroll shadow and transparent logo */}
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenDonateModal={() => setIsDonateModalOpen(true)}
        />

        {/* Main Content with smooth page transition */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            {currentPage === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
              >
                <HomePage
                  onNavigate={handleNavigate}
                  onOpenDonateModal={() => setIsDonateModalOpen(true)}
                />
              </motion.div>
            )}

            {currentPage === 'about' && (
              <motion.div
                key="about"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
              >
                <AboutProgramsPage
                  onNavigate={handleNavigate}
                  onOpenDonateModal={() => setIsDonateModalOpen(true)}
                />
              </motion.div>
            )}

            {currentPage === 'blog' && (
              <motion.div
                key="blog"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
              >
                <BlogPage
                  onNavigate={handleNavigate}
                  onOpenDonateModal={() => setIsDonateModalOpen(true)}
                />
              </motion.div>
            )}

            {currentPage === 'involved' && (
              <motion.div
                key="involved"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
              >
                <GetInvolvedPage
                  onNavigate={handleNavigate}
                  onOpenDonateModal={() => setIsDonateModalOpen(true)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer with deep wine background, cream logo, and newsletter */}
        <Footer
          onNavigate={handleNavigate}
          onOpenDonateModal={() => setIsDonateModalOpen(true)}
        />

        {/* Floating Actions: Back to top + WhatsApp Inquiry button */}
        <FloatingActions />

        {/* Global Donation Modal */}
        <DonationModal
          isOpen={isDonateModalOpen}
          onClose={() => setIsDonateModalOpen(false)}
        />
      </div>
    </BlogProvider>
  );
}
