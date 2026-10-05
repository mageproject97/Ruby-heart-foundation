import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Heart,
  Copy,
  Check,
  ShieldCheck,
  Building2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DonationModal: React.FC<DonationModalProps> = ({ isOpen, onClose }) => {
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [selectedAmount, setSelectedAmount] = useState<number | 'custom'>(10000);
  const [customAmount, setCustomAmount] = useState('');
  const [cause, setCause] = useState('Where Needed Most');
  const [copiedBank, setCopiedBank] = useState<string | null>(null);
  const [step, setStep] = useState<'select' | 'payment-method' | 'success'>('select');

  const presetAmounts = [5000, 10000, 25000, 50000, 100000];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedBank(id);
    setTimeout(() => setCopiedBank(null), 2500);
  };

  const getEffectiveAmount = () => {
    if (selectedAmount === 'custom') {
      return Number(customAmount) || 0;
    }
    return selectedAmount;
  };

  const resetModal = () => {
    setStep('select');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetModal}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
            className="relative w-full max-w-xl bg-[#FFF9F2] rounded-3xl shadow-2xl border border-[#6B1425]/15 overflow-hidden z-10 my-8"
          >
            {/* Header with burgundy gradient accent */}
            <div className="bg-[#6B1425] text-[#FFF9F2] p-6 sm:p-8 relative">
              <button
                onClick={resetModal}
                className="absolute top-5 right-5 p-2 rounded-full text-[#FBF1E6]/80 hover:text-[#FFF9F2] hover:bg-white/10 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E8C9B8] mb-1.5">
                <Heart className="w-3.5 h-3.5 fill-current text-[#B5485D]" />
                <span>Give with Compassion</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight">
                Support Ruby&apos;s Heart Foundation
              </h3>
              <p className="text-xs sm:text-sm text-[#FBF1E6]/80 mt-1 max-w-md">
                100% of your generous donation fuels verified medical outreaches, childhood education, and vulnerable community relief.
              </p>
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-8 space-y-6">
              {step === 'select' && (
                <>
                  {/* Frequency toggle */}
                  <div className="flex items-center p-1 bg-[#FBF1E6] rounded-xl border border-[#6B1425]/15">
                    <button
                      type="button"
                      onClick={() => setFrequency('one-time')}
                      className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                        frequency === 'one-time'
                          ? 'bg-[#6B1425] text-[#FFF9F2] shadow-sm'
                          : 'text-[#3A2A2D]/80 hover:text-[#6B1425]'
                      }`}
                    >
                      One-Time Donation
                    </button>
                    <button
                      type="button"
                      onClick={() => setFrequency('monthly')}
                      className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
                        frequency === 'monthly'
                          ? 'bg-[#6B1425] text-[#FFF9F2] shadow-sm'
                          : 'text-[#3A2A2D]/80 hover:text-[#6B1425]'
                      }`}
                    >
                      Monthly Impact Supporter
                    </button>
                  </div>

                  {/* Preset Amount Grid */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B1425] mb-2.5">
                      Select Giving Amount (NGN ₦)
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {presetAmounts.map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => {
                            setSelectedAmount(amt);
                            setCustomAmount('');
                          }}
                          className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                            selectedAmount === amt
                              ? 'bg-[#6B1425] text-[#FFF9F2] border-[#6B1425] shadow-sm'
                              : 'bg-white text-[#3A2A2D] border-[#6B1425]/15 hover:border-[#6B1425]/40'
                          }`}
                        >
                          ₦{amt.toLocaleString()}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setSelectedAmount('custom')}
                        className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                          selectedAmount === 'custom'
                            ? 'bg-[#6B1425] text-[#FFF9F2] border-[#6B1425] shadow-sm'
                            : 'bg-white text-[#3A2A2D] border-[#6B1425]/15 hover:border-[#6B1425]/40'
                        }`}
                      >
                        Custom Amount
                      </button>
                    </div>

                    {selectedAmount === 'custom' && (
                      <div className="mt-3 relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-medium text-[#3A2A2D]/60">
                          ₦
                        </span>
                        <input
                          type="number"
                          min="1000"
                          step="500"
                          value={customAmount}
                          onChange={(e) => setCustomAmount(e.target.value)}
                          placeholder="Enter donation amount in Naira"
                          className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-white border border-[#6B1425]/20 text-sm text-[#3A2A2D] focus:outline-none focus:border-[#6B1425]"
                        />
                      </div>
                    )}
                  </div>

                  {/* Fund Allocation Selection */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B1425] mb-2">
                      Direct My Gift To:
                    </label>
                    <select
                      value={cause}
                      onChange={(e) => setCause(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#6B1425]/20 text-xs sm:text-sm text-[#3A2A2D] focus:outline-none focus:border-[#6B1425]"
                    >
                      <option value="Where Needed Most">Where Needed Most (Urgent Relief & Operations)</option>
                      <option value="Healthcare Outreaches">Healthcare & Medical Outreaches in Rural Clinics</option>
                      <option value="Child Education">Childhood Education, Books & Uniforms</option>
                      <option value="Women Empowerment">Women & Widow Economic Empowerment</option>
                    </select>
                  </div>

                  {/* Proceed Button */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setStep('payment-method')}
                      className="w-full py-3.5 px-6 rounded-full bg-[#6B1425] hover:bg-[#4A0E1A] text-[#FFF9F2] font-semibold text-sm tracking-wide shadow-md transition-all flex items-center justify-center gap-2 group"
                    >
                      <span>Proceed with ₦{getEffectiveAmount().toLocaleString() || '0'}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </>
              )}

              {step === 'payment-method' && (
                <div className="space-y-5">
                  <div className="p-4 bg-[#FBF1E6] rounded-2xl border border-[#6B1425]/15 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-[#3A2A2D]/60 uppercase tracking-wider">
                        Donation Summary
                      </span>
                      <div className="font-serif text-2xl font-bold text-[#6B1425]">
                        ₦{getEffectiveAmount().toLocaleString()}
                        <span className="text-xs font-sans font-normal text-[#3A2A2D]/70 ml-1.5">
                          ({frequency === 'monthly' ? 'Monthly' : 'One-time'})
                        </span>
                      </div>
                      <div className="text-xs text-[#3A2A2D]/80 mt-0.5 font-medium">
                        Allocation: {cause}
                      </div>
                    </div>
                    <button
                      onClick={() => setStep('select')}
                      className="text-xs font-semibold text-[#B5485D] hover:underline"
                    >
                      Change
                    </button>
                  </div>

                  {/* Official Bank Details Card (Clearly marked placeholders) */}
                  <div className="bg-white p-5 rounded-2xl border border-[#6B1425]/20 space-y-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#6B1425] uppercase tracking-wider">
                      <Building2 className="w-4 h-4 text-[#B5485D]" />
                      <span>Official Foundation Bank Accounts (Nigeria)</span>
                    </div>

                    {/* Bank Account 1 */}
                    <div className="p-3.5 bg-[#FFF9F2] rounded-xl border border-[#6B1425]/10 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#6B1425]">
                          Zenith Bank PLC [Placeholder]
                        </span>
                        <span className="text-[11px] text-[#3A2A2D]/70 bg-white px-2 py-0.5 rounded border border-[#6B1425]/10">
                          Primary Operations
                        </span>
                      </div>
                      <div className="text-xs space-y-1 text-[#3A2A2D]">
                        <div className="flex justify-between">
                          <span className="text-[#3A2A2D]/70">Account Name:</span>
                          <span className="font-semibold">Ruby&apos;s Heart Foundation</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#3A2A2D]/70">Account Number:</span>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-[#6B1425] text-sm">
                              1029384756
                            </span>
                            <button
                              onClick={() => handleCopy('1029384756', 'zenith')}
                              className="p-1 rounded hover:bg-[#6B1425]/10 text-[#6B1425] transition-colors"
                              title="Copy account number"
                            >
                              {copiedBank === 'zenith' ? (
                                <Check className="w-4 h-4 text-emerald-600" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bank Account 2 */}
                    <div className="p-3.5 bg-[#FFF9F2] rounded-xl border border-[#6B1425]/10 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#6B1425]">
                          First Bank of Nigeria [Placeholder]
                        </span>
                        <span className="text-[11px] text-[#3A2A2D]/70 bg-white px-2 py-0.5 rounded border border-[#6B1425]/10">
                          Outreach & Relief
                        </span>
                      </div>
                      <div className="text-xs space-y-1 text-[#3A2A2D]">
                        <div className="flex justify-between">
                          <span className="text-[#3A2A2D]/70">Account Name:</span>
                          <span className="font-semibold">Ruby&apos;s Heart Foundation</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#3A2A2D]/70">Account Number:</span>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-[#6B1425] text-sm">
                              2038475619
                            </span>
                            <button
                              onClick={() => handleCopy('2038475619', 'firstbank')}
                              className="p-1 rounded hover:bg-[#6B1425]/10 text-[#6B1425] transition-colors"
                              title="Copy account number"
                            >
                              {copiedBank === 'firstbank' ? (
                                <Check className="w-4 h-4 text-emerald-600" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-[11px] text-[#3A2A2D]/75 italic leading-relaxed">
                      💡 Note: Online payment gateway integrations (Paystack & Flutterwave) can be seamlessly attached to this modal upon deploying live merchant keys.
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep('select')}
                      className="py-3 px-5 rounded-full border border-[#6B1425]/30 text-xs font-semibold text-[#6B1425] hover:bg-[#6B1425]/5"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep('success')}
                      className="flex-1 py-3 px-6 rounded-full bg-[#6B1425] hover:bg-[#4A0E1A] text-[#FFF9F2] text-xs sm:text-sm font-semibold shadow-md flex items-center justify-center gap-2"
                    >
                      <Sparkles className="w-4 h-4 text-[#E8C9B8]" />
                      <span>Confirm & Record Transfer Pledge</span>
                    </button>
                  </div>
                </div>
              )}

              {step === 'success' && (
                <div className="py-6 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#6B1425]/10 text-[#6B1425] flex items-center justify-center mx-auto">
                    <Heart className="w-8 h-8 fill-current text-[#6B1425] animate-pulse" />
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-[#6B1425]">
                    May Your Heart Be Blessed!
                  </h4>
                  <p className="text-sm text-[#3A2A2D]/80 max-w-md mx-auto leading-relaxed">
                    Thank you for partnering with Ruby&apos;s Heart Foundation to touch lives. If you completed a direct bank transfer, please send the transfer receipt to{' '}
                    <span className="font-semibold text-[#6B1425]">donations@rubysheartfoundation.org</span> or via our WhatsApp channel for your official tax and appreciation certificate.
                  </p>
                  <button
                    onClick={resetModal}
                    className="py-3 px-8 rounded-full bg-[#6B1425] text-[#FFF9F2] text-sm font-semibold shadow-md hover:bg-[#4A0E1A] transition-colors"
                  >
                    Done & Return
                  </button>
                </div>
              )}

              {/* Trust Badge */}
              <div className="pt-2 flex items-center justify-center gap-2 text-[11px] text-[#3A2A2D]/70 border-t border-[#6B1425]/10">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>Registered Non-Profit Organisation · Verified Direct Impact</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DonationModal;
