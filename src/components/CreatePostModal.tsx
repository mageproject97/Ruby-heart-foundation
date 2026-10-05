import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Heart,
  Eye,
  EyeOff,
  Trash2,
  Lock,
  Unlock,
  KeyRound,
  ShieldCheck,
} from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { BlogCategory, BlogPost } from '../types/blog';
import { IMAGES } from '../assets/imageAssets';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPostCreated?: (post: BlogPost) => void;
}

const REQUIRED_PASSCODE = 'Efficient904@';

const CATEGORIES: BlogCategory[] = [
  'Healthcare',
  'Education',
  'Community Relief',
  'Women & Youth',
  'Stories of Hope',
];

export const CreatePostModal: React.FC<CreatePostModalProps> = ({
  isOpen,
  onClose,
  onPostCreated,
}) => {
  const { addPost } = useBlog();

  // Passcode verification state
  const [isAuthorized, setIsAuthorized] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('rhf_editor_authorized') === 'true';
    } catch {
      return false;
    }
  });
  const [passcodeInput, setPasscodeInput] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [passcodeError, setPasscodeError] = useState('');

  // Story form state
  const [title, setTitle] = useState('');
  const [authorName, setAuthorName] = useState("Ruby's Heart Field Team");
  const [authorRole, setAuthorRole] = useState('Humanitarian Outreach Coordinator');
  const [category, setCategory] = useState<BlogCategory>('Healthcare');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState<string>('');
  const [imageCaption, setImageCaption] = useState('');
  const [imageInputMode, setImageInputMode] = useState<'upload' | 'url' | 'presets'>('upload');
  const [urlInput, setUrlInput] = useState('');

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const passcodeInputRef = useRef<HTMLInputElement>(null);

  // Focus passcode input when modal opens while unauthorized
  useEffect(() => {
    if (isOpen && !isAuthorized) {
      setPasscodeError('');
      setPasscodeInput('');
      setTimeout(() => {
        passcodeInputRef.current?.focus();
      }, 150);
    }
  }, [isOpen, isAuthorized]);

  const handleVerifyPasscode = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcodeInput.trim() === REQUIRED_PASSCODE) {
      setIsAuthorized(true);
      setPasscodeError('');
      try {
        sessionStorage.setItem('rhf_editor_authorized', 'true');
      } catch (err) {
        console.warn('sessionStorage unavailable', err);
      }
    } else {
      setPasscodeError('Invalid authorization code. Please enter the correct passkey (Efficient904@).');
    }
  };

  const handleLock = () => {
    setIsAuthorized(false);
    setPasscodeInput('');
    setPasscodeError('');
    try {
      sessionStorage.removeItem('rhf_editor_authorized');
    } catch {}
  };

  // Handle local image file upload & convert to data URL for persistent display
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setErrors((prev) => ({ ...prev, image: 'Please select a valid image file (PNG, JPG, WebP).' }));
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setImageUrl(result);
        setErrors((prev) => {
          const next = { ...prev };
          delete next.image;
          return next;
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleApplyUrl = () => {
    if (!urlInput.trim()) return;
    setImageUrl(urlInput.trim());
    setErrors((prev) => {
      const next = { ...prev };
      delete next.image;
      return next;
    });
  };

  // Helper to prefill a realistic test story for fast testing
  const handleFillSample = () => {
    setTitle('Medical Outreach Reaches 300 Mothers & Infants in Rumuekini');
    setCategory('Healthcare');
    setAuthorName('Dr. Chidi Okonkwo');
    setAuthorRole('Director of Healthcare Operations');
    setImageUrl(IMAGES.programHealth);
    setImageCaption('Volunteer pediatric nurses administering checkups at Rumuekini Town Hall.');
    setExcerpt(
      'Our weekend mobile health clinic delivered essential maternal health checks, pediatric immunizations, and clean delivery kits to families in Rumuekini.'
    );
    setContent(
      `Early on Saturday, over three hundred mothers and their young infants gathered at the Rumuekini community hall for the Ruby's Heart Foundation maternal wellness outreach.\n\nOur team of 14 volunteer medical practitioners conducted vitals checks, pediatric nutritional screenings, and distributed 250 maternal care packs containing hygienic delivery essentials, antiseptics, and infant blankets.\n\n"Access to prenatal counseling is often limited in remote villages," remarked Dr. Okonkwo. "By bringing the clinic directly to their community, we ensure no mother has to navigate pregnancy or childbirth in vulnerability."\n\nThank you to our dedicated donors and volunteers who continue to make these life-saving outreaches possible.`
    );
    setErrors({});
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!title.trim()) newErrors.title = 'Please enter a story title.';
    if (!content.trim()) newErrors.content = 'Please type the story content.';
    if (!authorName.trim()) newErrors.author = 'Please enter the author name.';
    if (!imageUrl) newErrors.image = 'Please upload or select an image for this post.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Auto-generate excerpt if empty
    const computedExcerpt =
      excerpt.trim() ||
      content.slice(0, 150).replace(/\n/g, ' ') + '...';

    // Calculate approximate read time (180 words/min)
    const wordCount = content.trim().split(/\s+/).length;
    const computedReadTime = Math.max(1, Math.ceil(wordCount / 180));

    setTimeout(() => {
      const newPost = addPost({
        title: title.trim(),
        excerpt: computedExcerpt,
        content: content.trim(),
        imageUrl,
        imageCaption: imageCaption.trim() || undefined,
        authorName: authorName.trim(),
        authorRole: authorRole.trim() || 'Contributor',
        category,
        readTimeMinutes: computedReadTime,
      });

      setIsSubmitting(false);
      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
        resetForm();
        onClose();
        if (onPostCreated) onPostCreated(newPost);
      }, 1200);
    }, 600);
  };

  const resetForm = () => {
    setTitle('');
    setExcerpt('');
    setContent('');
    setImageUrl('');
    setImageCaption('');
    setUrlInput('');
    setErrors({});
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
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
            className={`relative w-full ${
              !isAuthorized ? 'max-w-md' : 'max-w-2xl'
            } bg-[#FFF9F2] rounded-3xl shadow-2xl border border-[#6B1425]/15 overflow-hidden z-10 my-8 max-h-[92vh] flex flex-col transition-all duration-300`}
          >
            {/* ────────────────────────────────────────────────────────
                STEP 1: PASSCODE AUTHORIZATION GATE
                Requires code: Efficient904@
            ──────────────────────────────────────────────────────── */}
            {!isAuthorized ? (
              <div>
                {/* Security Gate Header */}
                <div className="bg-[#6B1425] text-[#FFF9F2] p-6 sm:p-8 relative text-center">
                  <button
                    onClick={onClose}
                    className="absolute top-5 right-5 p-2 rounded-full text-[#FBF1E6]/80 hover:text-[#FFF9F2] hover:bg-white/10 transition-colors"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="w-14 h-14 rounded-2xl bg-white/10 text-[#E8C9B8] flex items-center justify-center mx-auto mb-3 border border-white/15">
                    <KeyRound className="w-7 h-7" />
                  </div>

                  <div className="text-xs font-semibold uppercase tracking-widest text-[#E8C9B8] mb-1">
                    Editorial Board Security Gate
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight">
                    Enter Passcode to Post
                  </h3>

                  <p className="text-xs text-[#FBF1E6]/80 mt-2 max-w-xs mx-auto">
                    Administrative authorization is required to publish stories to the official Ruby&apos;s Heart Foundation feed.
                  </p>
                </div>

                {/* Passcode Input Form */}
                <div className="p-6 sm:p-8 space-y-5">
                  <form onSubmit={handleVerifyPasscode} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#6B1425] mb-2">
                        Authorization Code *
                      </label>
                      <div className="relative">
                        <input
                          ref={passcodeInputRef}
                          type={showPasscode ? 'text' : 'password'}
                          value={passcodeInput}
                          onChange={(e) => {
                            setPasscodeInput(e.target.value);
                            if (passcodeError) setPasscodeError('');
                          }}
                          placeholder="Enter passcode (e.g. Efficient904@)"
                          className={`w-full pl-4 pr-11 py-3 rounded-xl bg-white border ${
                            passcodeError ? 'border-red-500 ring-2 ring-red-500/20' : 'border-[#6B1425]/25'
                          } text-sm text-[#3A2A2D] font-mono tracking-wider focus:outline-none focus:border-[#6B1425]`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPasscode(!showPasscode)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#3A2A2D]/60 hover:text-[#6B1425] transition-colors"
                          title={showPasscode ? 'Hide passcode' : 'Show passcode'}
                        >
                          {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>

                      {passcodeError && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-2 text-xs text-red-600 flex items-center gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{passcodeError}</span>
                        </motion.p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                      <button
                        type="button"
                        onClick={onClose}
                        className="py-3 px-5 rounded-full border border-[#6B1425]/25 text-xs font-semibold text-[#6B1425] hover:bg-[#6B1425]/5 text-center"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-3 px-6 rounded-full bg-[#6B1425] hover:bg-[#4A0E1A] text-[#FFF9F2] text-xs sm:text-sm font-semibold shadow-md flex items-center justify-center gap-2 group transition-all"
                      >
                        <Unlock className="w-4 h-4 text-[#E8C9B8]" />
                        <span>Unlock Editor Access</span>
                      </button>
                    </div>
                  </form>

                  <div className="pt-2 text-center border-t border-[#6B1425]/10">
                    <p className="text-[11px] text-[#3A2A2D]/65">
                      Required Passkey: <code className="px-1.5 py-0.5 rounded bg-[#6B1425]/10 font-mono font-semibold text-[#6B1425]">Efficient904@</code>
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              /* ────────────────────────────────────────────────────────
                  STEP 2: FULL STORY CREATOR (UNLOCKED)
              ──────────────────────────────────────────────────────── */
              <>
                {/* Header */}
                <div className="bg-[#6B1425] text-[#FFF9F2] p-6 sm:p-7 relative shrink-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E8C9B8]">
                      <Heart className="w-3.5 h-3.5 fill-current text-[#B5485D]" />
                      <span>Field Reports & Stories of Hope</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Lock again affordance */}
                      <button
                        onClick={handleLock}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-medium text-[#FFF9F2] transition-colors"
                        title="Lock editor access"
                      >
                        <Lock className="w-3 h-3 text-[#E8C9B8]" />
                        <span>Lock</span>
                      </button>

                      <button
                        onClick={onClose}
                        className="p-1.5 rounded-full text-[#FBF1E6]/80 hover:text-[#FFF9F2] hover:bg-white/10 transition-colors"
                        aria-label="Close modal"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight">
                      Publish a Story
                    </h3>
                    {/* 1-Click Test Auto-Fill Button */}
                    <button
                      type="button"
                      onClick={handleFillSample}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-[#FFF9F2] text-xs font-medium transition-colors border border-[#E8C9B8]/30"
                      title="Populate fields with a ready-to-test story"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#E8C9B8]" />
                      <span>Auto-Fill Test Story</span>
                    </button>
                  </div>
                  <p className="text-xs text-[#FBF1E6]/80 mt-1">
                    Share an outreach milestone, testimony, or field reflection with the Ruby&apos;s Heart community.
                  </p>
                </div>

                {/* Scrollable Form Body */}
                <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
                  {showSuccess ? (
                    <div className="py-12 text-center space-y-4">
                      <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-10 h-10" />
                      </div>
                      <h4 className="font-serif text-3xl font-bold text-[#6B1425]">
                        Story Published Successfully!
                      </h4>
                      <p className="text-sm text-[#3A2A2D]/80 max-w-md mx-auto">
                        Your story has been verified and added to the official foundation feed.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Title */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#6B1425] mb-2">
                          Story Title *
                        </label>
                        <input
                          type="text"
                          value={title}
                          onChange={(e) => {
                            setTitle(e.target.value);
                            if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
                          }}
                          placeholder="e.g. Free Eye Screening Restores Vision for 120 Community Elders"
                          className={`w-full px-4 py-3 rounded-xl bg-white border ${
                            errors.title ? 'border-red-500' : 'border-[#6B1425]/20'
                          } text-sm text-[#3A2A2D] placeholder-[#3A2A2D]/40 focus:outline-none focus:border-[#6B1425] font-serif font-semibold text-lg`}
                        />
                        {errors.title && (
                          <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            <span>{errors.title}</span>
                          </p>
                        )}
                      </div>

                      {/* Category & Author Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#6B1425] mb-2">
                            Pillar / Category *
                          </label>
                          <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value as BlogCategory)}
                            className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#6B1425]/20 text-sm text-[#3A2A2D] focus:outline-none focus:border-[#6B1425]"
                          >
                            {CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#6B1425] mb-2">
                            Author Name *
                          </label>
                          <input
                            type="text"
                            value={authorName}
                            onChange={(e) => setAuthorName(e.target.value)}
                            placeholder="e.g. Dr. Ngozi Adeleke"
                            className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#6B1425]/20 text-sm text-[#3A2A2D] focus:outline-none focus:border-[#6B1425]"
                          />
                        </div>
                      </div>

                      {/* Author Role */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#6B1425] mb-2">
                          Author Role / Title
                        </label>
                        <input
                          type="text"
                          value={authorRole}
                          onChange={(e) => setAuthorRole(e.target.value)}
                          placeholder="e.g. Volunteer Physician, Education Coordinator, or Field Team"
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#6B1425]/20 text-sm text-[#3A2A2D] focus:outline-none focus:border-[#6B1425]"
                        />
                      </div>

                      {/* ────────────────────────────────────────────────────────
                          IMAGE UPLOAD & ATTACHMENT SECTION
                      ──────────────────────────────────────────────────────── */}
                      <div className="p-5 bg-[#FBF1E6] rounded-2xl border border-[#6B1425]/15 space-y-4">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold uppercase tracking-wider text-[#6B1425] flex items-center gap-1.5">
                            <ImageIcon className="w-4 h-4 text-[#B5485D]" />
                            <span>Story Featured Image *</span>
                          </label>

                          {/* Mode selection tabs */}
                          <div className="flex items-center gap-1 bg-[#FFF9F2] p-1 rounded-lg border border-[#6B1425]/10 text-xs">
                            <button
                              type="button"
                              onClick={() => setImageInputMode('upload')}
                              className={`px-2.5 py-1 rounded font-medium transition-colors ${
                                imageInputMode === 'upload'
                                  ? 'bg-[#6B1425] text-white'
                                  : 'text-[#3A2A2D]/70 hover:text-[#6B1425]'
                              }`}
                            >
                              Upload File
                            </button>
                            <button
                              type="button"
                              onClick={() => setImageInputMode('presets')}
                              className={`px-2.5 py-1 rounded font-medium transition-colors ${
                                imageInputMode === 'presets'
                                  ? 'bg-[#6B1425] text-white'
                                  : 'text-[#3A2A2D]/70 hover:text-[#6B1425]'
                              }`}
                            >
                              Gallery Presets
                            </button>
                            <button
                              type="button"
                              onClick={() => setImageInputMode('url')}
                              className={`px-2.5 py-1 rounded font-medium transition-colors ${
                                imageInputMode === 'url'
                                  ? 'bg-[#6B1425] text-white'
                                  : 'text-[#3A2A2D]/70 hover:text-[#6B1425]'
                              }`}
                            >
                              Image URL
                            </button>
                          </div>
                        </div>

                        {/* Mode 1: File Upload */}
                        {imageInputMode === 'upload' && (
                          <div>
                            <input
                              ref={fileInputRef}
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden"
                              id="story-image-upload"
                            />
                            <label
                              htmlFor="story-image-upload"
                              className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-[#6B1425]/30 hover:border-[#6B1425] rounded-xl cursor-pointer bg-white/70 hover:bg-white transition-colors text-center"
                            >
                              <Upload className="w-8 h-8 text-[#6B1425] mb-2" />
                              <span className="text-sm font-semibold text-[#6B1425]">
                                Click to select an image from your computer or phone
                              </span>
                              <span className="text-xs text-[#3A2A2D]/60 mt-1">
                                Supports PNG, JPG, WebP, or GIF (Instant preview)
                              </span>
                            </label>
                          </div>
                        )}

                        {/* Mode 2: Gallery Presets */}
                        {imageInputMode === 'presets' && (
                          <div className="space-y-2">
                            <span className="text-xs text-[#3A2A2D]/70">
                              Select from official foundation outreach photos:
                            </span>
                            <div className="grid grid-cols-4 gap-2">
                              {[
                                { name: 'Community Care', src: IMAGES.heroCare },
                                { name: 'Health Clinic', src: IMAGES.programHealth },
                                { name: 'Education', src: IMAGES.programEdu },
                                { name: 'Relief Hampers', src: IMAGES.programRelief },
                              ].map((preset, idx) => (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => {
                                    setImageUrl(preset.src);
                                    setErrors((prev) => {
                                      const next = { ...prev };
                                      delete next.image;
                                      return next;
                                    });
                                  }}
                                  className={`relative rounded-xl overflow-hidden border-2 aspect-video group ${
                                    imageUrl === preset.src
                                      ? 'border-[#6B1425] ring-2 ring-[#6B1425]/30'
                                      : 'border-transparent opacity-80 hover:opacity-100'
                                  }`}
                                >
                                  <img
                                    src={preset.src}
                                    alt={preset.name}
                                    className="w-full h-full object-cover"
                                  />
                                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-[10px] text-white font-medium p-1 text-center">
                                    {preset.name}
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Mode 3: Image URL */}
                        {imageInputMode === 'url' && (
                          <div className="flex gap-2">
                            <input
                              type="url"
                              value={urlInput}
                              onChange={(e) => setUrlInput(e.target.value)}
                              placeholder="Paste direct image link (https://...)"
                              className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#6B1425]/20 text-xs text-[#3A2A2D] focus:outline-none focus:border-[#6B1425]"
                            />
                            <button
                              type="button"
                              onClick={handleApplyUrl}
                              className="px-4 py-2 rounded-xl bg-[#6B1425] text-white text-xs font-semibold hover:bg-[#4A0E1A]"
                            >
                              Apply Link
                            </button>
                          </div>
                        )}

                        {/* Image Preview Box */}
                        {imageUrl && (
                          <div className="relative rounded-xl overflow-hidden border border-[#6B1425]/20 bg-white">
                            <div className="relative h-44 sm:h-52 w-full bg-stone-100">
                              <img
                                src={imageUrl}
                                alt="Story Preview"
                                className="w-full h-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => setImageUrl('')}
                                className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
                                title="Remove image"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="p-3">
                              <input
                                type="text"
                                value={imageCaption}
                                onChange={(e) => setImageCaption(e.target.value)}
                                placeholder="Optional: add an image caption or photo credit"
                                className="w-full text-xs text-[#3A2A2D]/80 placeholder-[#3A2A2D]/40 bg-transparent border-b border-[#6B1425]/15 pb-1 focus:outline-none focus:border-[#6B1425]"
                              />
                            </div>
                          </div>
                        )}

                        {errors.image && (
                          <p className="text-xs text-red-600 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            <span>{errors.image}</span>
                          </p>
                        )}
                      </div>

                      {/* Summary / Excerpt */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-xs font-bold uppercase tracking-wider text-[#6B1425]">
                            Short Summary / Excerpt
                          </label>
                          <span className="text-[11px] text-[#3A2A2D]/60">
                            Appears on blog card previews
                          </span>
                        </div>
                        <textarea
                          rows={2}
                          value={excerpt}
                          onChange={(e) => setExcerpt(e.target.value)}
                          placeholder="Brief 1-2 sentence preview to draw readers into the story..."
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#6B1425]/20 text-xs sm:text-sm text-[#3A2A2D] focus:outline-none focus:border-[#6B1425]"
                        />
                      </div>

                      {/* Full Story Content */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-xs font-bold uppercase tracking-wider text-[#6B1425]">
                            Full Story & Reflections *
                          </label>
                          <span className="text-[11px] text-[#3A2A2D]/60">
                            Write paragraphs freely
                          </span>
                        </div>
                        <textarea
                          rows={7}
                          value={content}
                          onChange={(e) => {
                            setContent(e.target.value);
                            if (errors.content) setErrors((prev) => ({ ...prev, content: '' }));
                          }}
                          placeholder="Type the full story here. Share what happened, quotes from beneficiaries or volunteers, and the emotional or community outcome..."
                          className={`w-full px-4 py-3 rounded-xl bg-white border ${
                            errors.content ? 'border-red-500' : 'border-[#6B1425]/20'
                          } text-sm text-[#3A2A2D] leading-relaxed focus:outline-none focus:border-[#6B1425]`}
                        />
                        {errors.content && (
                          <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            <span>{errors.content}</span>
                          </p>
                        )}
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#6B1425]/15">
                        <button
                          type="button"
                          onClick={onClose}
                          className="px-5 py-2.5 rounded-full border border-[#6B1425]/30 text-xs sm:text-sm font-semibold text-[#6B1425] hover:bg-[#6B1425]/5"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="px-7 py-3 rounded-full bg-[#6B1425] hover:bg-[#4A0E1A] text-[#FFF9F2] text-xs sm:text-sm font-semibold shadow-md flex items-center gap-2 disabled:opacity-50"
                        >
                          {isSubmitting ? (
                            <span>Publishing...</span>
                          ) : (
                            <>
                              <Heart className="w-4 h-4 fill-current text-[#FBF1E6]" />
                              <span>Publish Story</span>
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CreatePostModal;
