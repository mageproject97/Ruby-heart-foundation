import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  HandHeart,
  Users,
  Share2,
  Building2,
  Copy,
  Check,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  Clock,
  ChevronDown,
  Sparkles,
  Send,
  MessageCircle,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PageId } from '../components/Navbar';

interface GetInvolvedPageProps {
  onNavigate: (page: PageId) => void;
  onOpenDonateModal: () => void;
}

export const GetInvolvedPage: React.FC<GetInvolvedPageProps> = ({
  onOpenDonateModal,
}) => {
  // Donation box state
  const [donationFrequency, setDonationFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [selectedAmt, setSelectedAmt] = useState<number | 'custom'>(10000);
  const [customAmtVal, setCustomAmtVal] = useState('');
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  // Volunteer form state
  const [volName, setVolName] = useState('');
  const [volEmail, setVolEmail] = useState('');
  const [volPhone, setVolPhone] = useState('');
  const [volInterest, setVolInterest] = useState('Healthcare & Medical Field Team');
  const [volMessage, setVolMessage] = useState('');
  const [volSubmitted, setVolSubmitted] = useState(false);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // FAQ accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedAccount(id);
    setTimeout(() => setCopiedAccount(null), 2500);
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volName || !volEmail) return;
    setVolSubmitted(true);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;
    setContactSubmitted(true);
  };

  const waysToHelp = [
    {
      icon: Heart,
      title: 'Make a Financial Gift',
      desc: 'Fund essential medicine, surgical interventions, school fees, and nutritious food hampers with complete transparency.',
      actionLabel: 'Donate Online or by Bank Transfer',
      onClick: onOpenDonateModal,
    },
    {
      icon: HandHeart,
      title: 'Volunteer in the Field',
      desc: 'Join our compassionate team of physicians, teachers, pharmacists, youth mentors, and logistics specialists.',
      actionLabel: 'Fill Volunteer Form Below',
      onClick: () => {
        const el = document.getElementById('volunteer-form');
        el?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      icon: Building2,
      title: 'Corporate Partnership',
      desc: 'Partner your company or foundation to sponsor community health camps, maternal programs, or digital learning labs.',
      actionLabel: 'Contact Our Partnerships Lead',
      onClick: () => {
        const el = document.getElementById('contact-section');
        el?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      icon: Share2,
      title: 'Spread the Compassion',
      desc: 'Amplify our stories on your social platforms, invite family and friends to donate, or organize a localized fundraiser.',
      actionLabel: 'Share Official Foundation Links',
      onClick: () => {
        if (navigator.share) {
          navigator.share({
            title: "Ruby's Heart Foundation",
            text: "Join hands with Ruby's Heart Foundation to bring healthcare, education, and community relief with compassion.",
            url: window.location.href,
          }).catch(() => {});
        } else {
          navigator.clipboard.writeText(window.location.href);
          alert('Foundation link copied to clipboard!');
        }
      },
    },
  ];

  const faqs = [
    {
      q: "Where is Ruby's Heart Foundation located, and where do you operate?",
      a: "Our headquarters are based in Port Harcourt, Rivers State, Nigeria. We conduct field outreaches across the Niger Delta region and collaborate with local community heads, healthcare clinics, and schools to identify and serve the most marginalized towns and settlements.",
    },
    {
      q: 'How can I verify that my donation reached the beneficiaries?',
      a: 'We pride ourselves on 100% operational transparency. Donors receive personalized photographic updates, verified milestone reports, and our public quarterly financial expenditure balance sheet. You are also welcome to join us on field mission days.',
    },
    {
      q: 'Can I specify exactly which program receives my donation?',
      a: 'Yes! When donating via our online portal or bank transfer, you can specify your designated focus (Healthcare & Medical Outreaches, Child Education & Scholarships, Widow Empowerment, or Emergency Food Relief).',
    },
    {
      q: 'What skills are needed to volunteer?',
      a: 'We welcome both specialized professionals (doctors, nurses, dentists, teachers, accountants, photographers) as well as passionate community champions who assist with packing food hampers, crowd coordination, registration, and patient check-ins.',
    },
    {
      q: 'Can international donors outside Nigeria contribute?',
      a: 'Absolutely. We support international wire transfers and will be launching our multi-currency card portal (USD, GBP, EUR via Stripe/Paystack). Contact our treasury office for specialized donor wire instructions.',
    },
  ];

  return (
    <div className="pt-24 pb-20">
      {/* ────────────────────────────────────────────────────────
          PAGE HERO & BREADCRUMB
      ──────────────────────────────────────────────────────── */}
      <section className="bg-[#FBF1E6] py-14 sm:py-20 border-b border-[#6B1425]/10 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs uppercase tracking-widest text-[#B5485D] font-semibold block mb-3">
            Stand With Us in Compassion
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#6B1425] text-balance"
          >
            Get Involved & Make an Impact
          </motion.h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-[#3A2A2D]/80 leading-relaxed">
            Every heart can heal another. Whether you contribute financial resources, dedicate volunteer hours, or partner with us institutionally, you become an essential heartbeat of this foundation.
          </p>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          WAYS TO HELP (INTERACTIVE CARDS)
      ──────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 bg-[#FFF9F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Multiple Paths to Support"
            title="How You Can Transform Lives Today"
            subtitle="Choose the avenue that best reflects your passion, resources, and capacity to bless others."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {waysToHelp.map((way, idx) => {
              const Icon = way.icon;
              return (
                <div
                  key={idx}
                  onClick={way.onClick}
                  className="bg-[#FBF1E6] p-8 rounded-3xl border border-[#6B1425]/15 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#6B1425] text-[#FFF9F2] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-[#6B1425] mb-2 group-hover:text-[#4A0E1A]">
                      {way.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#3A2A2D]/80 leading-relaxed">
                      {way.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#6B1425]/10">
                    <span className="text-xs font-bold text-[#6B1425] group-hover:text-[#B5485D] inline-flex items-center gap-1">
                      <span>{way.actionLabel}</span>
                      <span>→</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          DIRECT GIVING & BANK TRANSFER CONSOLE
      ──────────────────────────────────────────────────────── */}
      <section id="donate-section" className="py-20 sm:py-24 bg-[#FBF1E6] border-y border-[#6B1425]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Direct Financial Stewardship"
            title="Make a Direct Donation"
            subtitle="Support our field missions directly via local bank transfer or our automated giving portal."
          />

          <div className="mt-12 bg-[#FFF9F2] p-8 sm:p-12 rounded-3xl border border-[#6B1425]/15 shadow-md space-y-8">
            {/* Frequency selection */}
            <div className="flex items-center p-1 bg-[#FBF1E6] rounded-xl border border-[#6B1425]/15 max-w-md mx-auto">
              <button
                type="button"
                onClick={() => setDonationFrequency('one-time')}
                className={`flex-1 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                  donationFrequency === 'one-time'
                    ? 'bg-[#6B1425] text-[#FFF9F2] shadow-sm'
                    : 'text-[#3A2A2D]/80 hover:text-[#6B1425]'
                }`}
              >
                One-Time Gift
              </button>
              <button
                type="button"
                onClick={() => setDonationFrequency('monthly')}
                className={`flex-1 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                  donationFrequency === 'monthly'
                    ? 'bg-[#6B1425] text-[#FFF9F2] shadow-sm'
                    : 'text-[#3A2A2D]/80 hover:text-[#6B1425]'
                }`}
              >
                Monthly Sustainer
              </button>
            </div>

            {/* Preset amounts */}
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#6B1425] mb-3 text-center">
                Select Contribution Amount (NGN ₦)
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {[5000, 10000, 25000, 50000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setSelectedAmt(amt);
                      setCustomAmtVal('');
                    }}
                    className={`py-3 px-3 rounded-xl text-sm font-semibold border transition-all ${
                      selectedAmt === amt
                        ? 'bg-[#6B1425] text-[#FFF9F2] border-[#6B1425] shadow-sm'
                        : 'bg-white text-[#3A2A2D] border-[#6B1425]/15 hover:border-[#6B1425]/40'
                    }`}
                  >
                    ₦{amt.toLocaleString()}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setSelectedAmt('custom')}
                  className={`col-span-2 sm:col-span-1 py-3 px-3 rounded-xl text-sm font-semibold border transition-all ${
                    selectedAmt === 'custom'
                      ? 'bg-[#6B1425] text-[#FFF9F2] border-[#6B1425] shadow-sm'
                      : 'bg-white text-[#3A2A2D] border-[#6B1425]/15 hover:border-[#6B1425]/40'
                  }`}
                >
                  Custom
                </button>
              </div>

              {selectedAmt === 'custom' && (
                <div className="mt-4 max-w-md mx-auto relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#3A2A2D]/60">
                    ₦
                  </span>
                  <input
                    type="number"
                    min="1000"
                    value={customAmtVal}
                    onChange={(e) => setCustomAmtVal(e.target.value)}
                    placeholder="Enter custom amount in Naira"
                    className="w-full pl-9 pr-4 py-3 rounded-xl bg-white border border-[#6B1425]/20 text-sm text-[#3A2A2D] focus:outline-none focus:border-[#6B1425]"
                  />
                </div>
              )}
            </div>

            {/* Official Bank Account Details */}
            <div className="p-6 bg-[#FBF1E6] rounded-2xl border border-[#6B1425]/15 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6B1425]">
                <Building2 className="w-4 h-4 text-[#B5485D]" />
                <span>Official Nigerian Bank Transfer Information [Placeholders]</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Account 1 */}
                <div className="p-4 bg-white rounded-xl border border-[#6B1425]/15 space-y-2">
                  <div className="text-xs font-bold text-[#6B1425]">
                    Zenith Bank PLC [Placeholder]
                  </div>
                  <div className="text-xs space-y-1">
                    <p className="text-[#3A2A2D]/70">Account Name: <span className="font-semibold text-[#3A2A2D]">Ruby&apos;s Heart Foundation</span></p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-mono font-bold text-sm text-[#6B1425]">1029384756</span>
                      <button
                        onClick={() => handleCopy('1029384756', 'zenith-page')}
                        className="px-2.5 py-1 rounded bg-[#6B1425]/10 hover:bg-[#6B1425] hover:text-[#FFF9F2] text-[#6B1425] text-xs font-semibold flex items-center gap-1 transition-colors"
                      >
                        {copiedAccount === 'zenith-page' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Account 2 */}
                <div className="p-4 bg-white rounded-xl border border-[#6B1425]/15 space-y-2">
                  <div className="text-xs font-bold text-[#6B1425]">
                    First Bank of Nigeria [Placeholder]
                  </div>
                  <div className="text-xs space-y-1">
                    <p className="text-[#3A2A2D]/70">Account Name: <span className="font-semibold text-[#3A2A2D]">Ruby&apos;s Heart Foundation</span></p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-mono font-bold text-sm text-[#6B1425]">2038475619</span>
                      <button
                        onClick={() => handleCopy('2038475619', 'firstbank-page')}
                        className="px-2.5 py-1 rounded bg-[#6B1425]/10 hover:bg-[#6B1425] hover:text-[#FFF9F2] text-[#6B1425] text-xs font-semibold flex items-center gap-1 transition-colors"
                      >
                        {copiedAccount === 'firstbank-page' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#3A2A2D]/70 leading-relaxed italic">
                Note: Online card checkout (Paystack, Flutterwave, and Stripe) can be activated at any time. When making a bank transfer, kindly use your name as the reference or send the transaction receipt to <strong className="text-[#6B1425]">donations@rubysheartfoundation.org</strong>.
              </p>
            </div>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={onOpenDonateModal}
                className="px-8 py-4 rounded-full bg-[#6B1425] hover:bg-[#4A0E1A] text-[#FFF9F2] font-semibold text-sm shadow-md transition-colors inline-flex items-center gap-2"
              >
                <Heart className="w-4 h-4 fill-current text-[#FBF1E6]" />
                <span>Open Instant Giving Window</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          VOLUNTEER SIGN-UP FORM
      ──────────────────────────────────────────────────────── */}
      <section id="volunteer-form" className="py-20 sm:py-24 bg-[#FFF9F2]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Hands of Mercy"
            title="Become a Registered Volunteer"
            subtitle="Lend your skills, time, and heart to our field missions. Join a welcoming family of change-makers."
          />

          <div className="mt-12 bg-[#FBF1E6] p-8 sm:p-12 rounded-3xl border border-[#6B1425]/15 shadow-sm">
            {volSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-[#6B1425]">
                  Welcome to the Heart Family!
                </h3>
                <p className="text-sm text-[#3A2A2D]/85 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#6B1425]">{volName}</strong>. Our volunteer coordinator will reach out to <strong className="text-[#6B1425]">{volEmail}</strong> within 48 hours with upcoming outreach dates and onboarding materials.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setVolSubmitted(false);
                    setVolName('');
                    setVolEmail('');
                    setVolPhone('');
                    setVolMessage('');
                  }}
                  className="mt-4 px-6 py-2.5 rounded-full border border-[#6B1425] text-xs font-semibold text-[#6B1425] hover:bg-[#6B1425] hover:text-[#FFF9F2] transition-colors"
                >
                  Submit Another Volunteer Application
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleVolunteerSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B1425] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={volName}
                      onChange={(e) => setVolName(e.target.value)}
                      placeholder="e.g. Dr. Ngozi Adeleke"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#6B1425]/20 text-sm text-[#3A2A2D] focus:outline-none focus:border-[#6B1425]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B1425] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={volEmail}
                      onChange={(e) => setVolEmail(e.target.value)}
                      placeholder="e.g. ngozi@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#6B1425]/20 text-sm text-[#3A2A2D] focus:outline-none focus:border-[#6B1425]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B1425] mb-2">
                      Phone Number / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={volPhone}
                      onChange={(e) => setVolPhone(e.target.value)}
                      placeholder="+234 801 234 5678"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#6B1425]/20 text-sm text-[#3A2A2D] focus:outline-none focus:border-[#6B1425]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B1425] mb-2">
                      Primary Area of Interest
                    </label>
                    <select
                      value={volInterest}
                      onChange={(e) => setVolInterest(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#6B1425]/20 text-sm text-[#3A2A2D] focus:outline-none focus:border-[#6B1425]"
                    >
                      <option value="Healthcare & Medical Field Team">Healthcare & Mobile Medical Clinic</option>
                      <option value="Education, Tutoring & Youth">Education, Tutoring & Youth Mentorship</option>
                      <option value="Relief Hamper Packing & Logistics">Food Hamper Assembly & Logistics</option>
                      <option value="Media, Photography & Storytelling">Media, Photography & Creative Storytelling</option>
                      <option value="General Field Support">General Community Field Support</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B1425] mb-2">
                    Tell us briefly why you want to serve with Ruby&apos;s Heart
                  </label>
                  <textarea
                    rows={4}
                    value={volMessage}
                    onChange={(e) => setVolMessage(e.target.value)}
                    placeholder="Share your background, passions, or any specific skills you wish to offer..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#6B1425]/20 text-sm text-[#3A2A2D] focus:outline-none focus:border-[#6B1425]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-full bg-[#6B1425] hover:bg-[#4A0E1A] text-[#FFF9F2] font-semibold text-sm shadow-md transition-colors flex items-center justify-center gap-2 group"
                >
                  <HandHeart className="w-5 h-5 text-[#E8C9B8]" />
                  <span>Submit Volunteer Application</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          CONTACT SECTION & INTERACTIVE MAP PLACEHOLDER
      ──────────────────────────────────────────────────────── */}
      <section id="contact-section" className="py-20 sm:py-24 bg-[#FBF1E6] border-y border-[#6B1425]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Direct Communication"
            title="We Would Love to Hear From You"
            subtitle="Have questions about partnerships, beneficiary nominations, or donor receipts? Reach out to our operational team."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-14">
            {/* Contact details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#FFF9F2] p-8 rounded-3xl border border-[#6B1425]/15 space-y-6">
                <h3 className="font-serif text-2xl font-bold text-[#6B1425]">
                  Headquarters & Liaison Office
                </h3>

                <ul className="space-y-4 text-sm text-[#3A2A2D]/85">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#B5485D] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[#6B1425]">Official Address:</strong>
                      <span>Plot 14, Trans-Amadi Industrial Layout, Port Harcourt, Rivers State, Nigeria [Placeholder]</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#B5485D] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[#6B1425]">Telephone Line:</strong>
                      <a href="tel:+2348007829432" className="hover:text-[#6B1425]">
                        +234 (0) 800-RUBY-HEART [Placeholder]
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#B5485D] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[#6B1425]">General Inquiries:</strong>
                      <a href="mailto:info@rubysheartfoundation.org" className="hover:text-[#6B1425]">
                        info@rubysheartfoundation.org [Placeholder]
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#B5485D] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[#6B1425]">Visiting Hours:</strong>
                      <span>Monday to Friday: 8:30 AM – 5:00 PM (WAT)</span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Map Placeholder with realistic styling */}
              <div className="bg-[#FFF9F2] p-4 rounded-3xl border border-[#6B1425]/15 overflow-hidden">
                <div className="relative h-48 rounded-2xl bg-[#E8C9B8]/30 flex flex-col items-center justify-center text-center p-4 border border-[#6B1425]/10">
                  <MapPin className="w-8 h-8 text-[#6B1425] animate-bounce mb-2" />
                  <span className="font-serif font-bold text-[#6B1425] text-base">
                    Port Harcourt, Rivers State, Nigeria
                  </span>
                  <span className="text-xs text-[#3A2A2D]/70 mt-1">
                    Trans-Amadi Administrative Hub [Interactive Map View]
                  </span>
                </div>
              </div>
            </div>

            {/* Direct message form */}
            <div className="lg:col-span-7">
              <div className="bg-[#FFF9F2] p-8 sm:p-12 rounded-3xl border border-[#6B1425]/15 shadow-sm">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#6B1425] mb-2">
                  Send a Direct Message
                </h3>
                <p className="text-xs sm:text-sm text-[#3A2A2D]/75 mb-6">
                  We reply to all inquiries, partnership proposals, and volunteer questions within 24 to 48 hours.
                </p>

                {contactSubmitted ? (
                  <div className="p-6 bg-[#FBF1E6] rounded-2xl border border-[#6B1425]/20 text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
                    <h4 className="font-serif text-2xl font-bold text-[#6B1425]">
                      Message Received with Gratitude
                    </h4>
                    <p className="text-sm text-[#3A2A2D]/80 max-w-sm mx-auto">
                      Thank you, {contactName}. A member of our executive liaison team will contact you shortly at {contactEmail}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setContactSubmitted(false)}
                      className="text-xs font-semibold text-[#6B1425] underline pt-2"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B1425] mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#6B1425]/20 text-sm text-[#3A2A2D] focus:outline-none focus:border-[#6B1425]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B1425] mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="you@domain.com"
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#6B1425]/20 text-sm text-[#3A2A2D] focus:outline-none focus:border-[#6B1425]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B1425] mb-1.5">
                        Subject
                      </label>
                      <input
                        type="text"
                        value={contactSubject}
                        onChange={(e) => setContactSubject(e.target.value)}
                        placeholder="Partnership, Inquiries, or Beneficiary Nomination"
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#6B1425]/20 text-sm text-[#3A2A2D] focus:outline-none focus:border-[#6B1425]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B1425] mb-1.5">
                        Your Message *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Write your message here..."
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#6B1425]/20 text-sm text-[#3A2A2D] focus:outline-none focus:border-[#6B1425]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 rounded-full bg-[#6B1425] hover:bg-[#4A0E1A] text-[#FFF9F2] font-semibold text-sm shadow-md transition-colors flex items-center justify-center gap-2 group"
                    >
                      <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      <span>Send Official Message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          FAQ ACCORDION
      ──────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 bg-[#FFF9F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Clarity & Trust"
            title="Frequently Asked Questions"
            subtitle="Common inquiries regarding donations, volunteer registration, and how our missions are organized."
          />

          <div className="mt-12 space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-[#6B1425]/15 bg-[#FBF1E6] overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1425]"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-lg sm:text-xl font-bold text-[#6B1425]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#6B1425] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-[#3A2A2D]/85 leading-relaxed border-t border-[#6B1425]/10 pt-4">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          FINAL HEARTFELT THANK-YOU MESSAGE
      ──────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-[#6B1425] text-[#FFF9F2] text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto text-[#E8C9B8]">
            <Heart className="w-6 h-6 fill-current" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#FFF9F2]">
            From Our Heart to Yours — Thank You
          </h2>
          <p className="text-base sm:text-lg text-[#FBF1E6]/90 leading-relaxed max-w-xl mx-auto">
            Every step we take into a village, every medication dispensed, and every child welcomed into a classroom is made possible because you care. May your generosity and compassion return to you manifold.
          </p>
          <div className="pt-3 text-xs tracking-[0.25em] uppercase text-[#E8C9B8]">
            Ruby&apos;s Heart Foundation · Compassion • Care • Impact
          </div>
        </div>
      </section>
    </div>
  );
};

export default GetInvolvedPage;
