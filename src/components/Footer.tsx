import React, { useState } from 'react';
import {
  Heart,
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import RubyLogo from './RubyLogo';
import { PageId } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenDonateModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenDonateModal,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#4A0E1A] text-[#FFF9F2] relative overflow-hidden pt-16 sm:pt-20 pb-12 border-t border-[#6B1425]/40">
      {/* Subtle background heart motif glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#6B1425]/40 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#6B1425]/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 pb-14 border-b border-[#FBF1E6]/15">
          {/* Column 1 & 2: Brand Lockup & Purpose */}
          <div className="lg:col-span-2 space-y-5">
            <button
              onClick={() => handleNav('home')}
              className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF1E6] rounded-lg"
              aria-label="Ruby's Heart Foundation Home"
            >
              {/* Cream logo on deep wine background */}
              <RubyLogo variant="cream" layout="horizontal" size="md" />
            </button>

            <p className="text-sm sm:text-base leading-relaxed text-[#FBF1E6]/80 max-w-sm">
              Dedicated to restoring hope, dignity, and tangible support across
              underserved communities. Every program is rooted in authentic care,
              unconditional empathy, and measurable impact.
            </p>

            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#E8C9B8]">
              <Heart className="w-3.5 h-3.5 fill-current text-[#B5485D]" />
              <span>Compassion • Care • Impact</span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { name: 'Facebook', href: '#' },
                { name: 'Instagram', href: '#' },
                { name: 'LinkedIn', href: '#' },
                { name: 'YouTube', href: '#' },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-9 h-9 rounded-full bg-[#6B1425] hover:bg-[#B5485D] text-[#FFF9F2] flex items-center justify-center text-xs font-semibold tracking-tight transition-all duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C9B8]"
                  aria-label={`Visit our ${social.name} page`}
                >
                  {social.name.substring(0, 2)}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Quick Navigation */}
          <div>
            <h4 className="font-serif text-lg font-semibold tracking-wide text-[#FFF9F2] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => handleNav('home')}
                  className="text-[#FBF1E6]/75 hover:text-[#FFF9F2] hover:translate-x-1 transition-all"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="text-[#FBF1E6]/75 hover:text-[#FFF9F2] hover:translate-x-1 transition-all"
                >
                  Our Story & Mission
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="text-[#FBF1E6]/75 hover:text-[#FFF9F2] hover:translate-x-1 transition-all"
                >
                  Outreach Programs
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('blog')}
                  className="text-[#FBF1E6]/75 hover:text-[#FFF9F2] hover:translate-x-1 transition-all"
                >
                  Stories & Field Blog
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('involved')}
                  className="text-[#FBF1E6]/75 hover:text-[#FFF9F2] hover:translate-x-1 transition-all"
                >
                  Volunteer With Us
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenDonateModal}
                  className="text-[#E8C9B8] hover:text-[#FFF9F2] font-medium flex items-center gap-1.5 hover:translate-x-1 transition-all"
                >
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  <span>Donate to Support</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Location */}
          <div>
            <h4 className="font-serif text-lg font-semibold tracking-wide text-[#FFF9F2] mb-4">
              Contact & Location
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-[#FBF1E6]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E8C9B8] shrink-0 mt-0.5" />
                <span>
                  Plot 14, Trans-Amadi Industrial Layout, Port Harcourt, Rivers State, Nigeria{' '}
                  <span className="text-[#E8C9B8]/80 text-[11px] block mt-0.5">
                    (Official Headquarters)
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E8C9B8] shrink-0" />
                <a
                  href="tel:+2348007829432"
                  className="hover:text-[#FFF9F2] transition-colors"
                >
                  +234 (0) 800-RUBY-HEART (Placeholder)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E8C9B8] shrink-0" />
                <a
                  href="mailto:contact@rubysheart.org"
                  className="hover:text-[#FFF9F2] transition-colors"
                >
                  info@rubysheartfoundation.org (Placeholder)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#E8C9B8] shrink-0" />
                <span>Mon – Fri: 8:30 AM – 5:00 PM (WAT)</span>
              </li>
            </ul>
          </div>

          {/* Column 5: Newsletter */}
          <div>
            <h4 className="font-serif text-lg font-semibold tracking-wide text-[#FFF9F2] mb-4">
              Heartbeat Newsletter
            </h4>
            <p className="text-xs sm:text-sm text-[#FBF1E6]/75 mb-3 leading-relaxed">
              Receive quarterly impact reports, heart-touching stories, and verified updates directly from our field teams.
            </p>

            {subscribed ? (
              <div className="p-3 bg-[#6B1425] rounded-xl border border-[#E8C9B8]/30 flex items-center gap-2 text-xs text-[#FFF9F2]">
                <CheckCircle2 className="w-4 h-4 text-[#E8C9B8] shrink-0" />
                <span>Thank you for joining our community of compassion!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#380A13] border border-[#6B1425] text-xs text-[#FFF9F2] placeholder-[#FBF1E6]/40 focus:outline-none focus:border-[#E8C9B8]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-[#6B1425] hover:bg-[#85182F] text-[#FFF9F2] text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 group"
                >
                  <span>Stay Connected</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FBF1E6]/60 gap-4">
          <p>
            © 2026 Ruby&apos;s Heart Foundation. Compassion • Care • Impact. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="hover:text-[#FFF9F2] transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span>·</span>
            <span className="hover:text-[#FFF9F2] transition-colors cursor-pointer">
              Terms of Service
            </span>
            <span>·</span>
            <span className="hover:text-[#FFF9F2] transition-colors cursor-pointer">
              Annual Financials
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
