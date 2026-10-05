import React from 'react';
import { motion } from 'motion/react';
import {
  Heart,
  Stethoscope,
  GraduationCap,
  Users,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Calendar,
  CheckCircle2,
} from 'lucide-react';
import RubyLogo from '../components/RubyLogo';
import SectionHeading from '../components/SectionHeading';
import StatCounter from '../components/StatCounter';
import TestimonialSlider from '../components/TestimonialSlider';
import { PageId } from '../components/Navbar';
import { IMAGES } from '../assets/imageAssets';
import { useBlog } from '../context/BlogContext';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenDonateModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenDonateModal,
}) => {
  const { posts } = useBlog();
  const latestPosts = posts.slice(0, 3);
  const programsPreview = [
    {
      icon: Stethoscope,
      title: 'Healthcare Support & Clinics',
      description:
        'Free community mobile health clinics, essential medications, maternal checkups, and diagnostic screenings for underserved rural families.',
      stat: '14,200+ Consultations',
      image: IMAGES.programHealth,
    },
    {
      icon: GraduationCap,
      title: 'Education & Empowerment',
      description:
        'Tuition sponsorships, school bags, notebooks, and digital literacy workshops to ensure every child stays in school and builds a future.',
      stat: '3,850+ Students Supported',
      image: IMAGES.programEdu,
    },
    {
      icon: Users,
      title: 'Community Relief & Food Drives',
      description:
        'Direct nutritional aid hampers, clean water initiatives, and rapid emergency intervention packages for vulnerable households.',
      stat: '9,500+ Aid Packages',
      image: IMAGES.programRelief,
    },
    {
      icon: Heart,
      title: 'Women & Children Dignity Care',
      description:
        'Vocational grants for widows, mother-infant wellness kits, and community mentorship fostering long-term family stability.',
      stat: '850+ Women Empowered',
      image: IMAGES.programWomen,
    },
  ];

  return (
    <div className="relative">
      {/* ────────────────────────────────────────────────────────
          HERO SECTION
          Full-screen cream background with floating heart particles,
          grand headline, supporting paragraph, CTA buttons, and
          animating logo.
      ──────────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
        {/* Soft Ambient Particles & Floating Hearts */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-[8%] text-[#B5485D]/25 animate-float-slow">
            <Heart className="w-10 h-10 fill-current" />
          </div>
          <div className="absolute top-1/3 right-[10%] text-[#6B1425]/20 animate-float-delayed">
            <Heart className="w-14 h-14 fill-current" />
          </div>
          <div className="absolute bottom-1/4 left-[15%] text-[#B5485D]/20 animate-float-delayed">
            <Heart className="w-8 h-8 fill-current" />
          </div>
          <div className="absolute top-20 right-1/4 text-[#B5485D]/15 animate-float-slow">
            <Heart className="w-6 h-6 fill-current" />
          </div>

          {/* Gentle Warm Radial Gradients */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#B5485D]/8 rounded-full blur-3xl pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content Column */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 text-center lg:text-left space-y-6"
            >
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF9F2] border border-[#6B1425]/15 shadow-sm text-xs font-semibold text-[#6B1425]">
                <ShieldCheck className="w-4 h-4 text-[#B5485D]" />
                <span className="tracking-wide">Official Non-Profit Foundation</span>
                <span className="text-[#3A2A2D]/40">·</span>
                <span className="text-[#B5485D]">Port Harcourt, Nigeria</span>
              </div>

              {/* Main Headline with balanced typography */}
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight text-[#6B1425] leading-[1.08] text-balance">
                Where Every Heart <br />
                <span className="italic font-normal text-[#B5485D]">Finds Hope.</span>
              </h1>

              {/* Supporting narrative */}
              <p className="text-base sm:text-lg md:text-xl text-[#3A2A2D]/85 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                At Ruby&apos;s Heart Foundation, we walk alongside vulnerable children, families, and elders—providing life-saving healthcare, quality education, and immediate community relief with dignity and unconditional care.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={onOpenDonateModal}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#6B1425] hover:bg-[#4A0E1A] text-[#FFF9F2] font-semibold text-base tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2.5 active:scale-95 group"
                >
                  <Heart className="w-5 h-5 fill-current text-[#FBF1E6] animate-pulse group-hover:scale-110 transition-transform" />
                  <span>Donate Now</span>
                </button>

                <button
                  onClick={() => onNavigate('about')}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#FFF9F2] hover:bg-white text-[#6B1425] border border-[#6B1425]/25 font-semibold text-base tracking-wide shadow-sm hover:shadow transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Tagline confirmation */}
              <div className="pt-4 flex items-center justify-center lg:justify-start gap-4 text-xs font-semibold tracking-[0.25em] uppercase text-[#6B1425]/70">
                <span>Compassion</span>
                <span className="text-[#B5485D]">•</span>
                <span>Care</span>
                <span className="text-[#B5485D]">•</span>
                <span>Impact</span>
              </div>
            </motion.div>

            {/* Right Column: Hero Visual with Transparent Official Logo & Photographic Glimpse */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col items-center justify-center"
            >
              <div className="relative w-full max-w-md">
                {/* Visual Card Backdrop */}
                <div className="relative p-8 sm:p-10 rounded-3xl bg-[#FFF9F2]/90 border border-[#6B1425]/15 shadow-xl backdrop-blur-sm flex flex-col items-center text-center overflow-hidden">
                  {/* Subtle corner heart accent */}
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#B5485D]/10 rounded-full blur-xl pointer-events-none" />

                  {/* Official Emblem & Typography (Transparent SVG) */}
                  <RubyLogo variant="burgundy" layout="full" className="w-full max-w-[320px] transition-transform duration-500 hover:scale-[1.03]" />

                  {/* Operational mission statement */}
                  <div className="mt-6 pt-5 border-t border-[#6B1425]/15 w-full flex items-center justify-between text-xs text-[#3A2A2D]/80">
                    <span className="font-semibold text-[#6B1425]">
                      100% Direct Impact
                    </span>
                    <span className="text-[#3A2A2D]/40">·</span>
                    <span>Verified Outreaches</span>
                    <span className="text-[#3A2A2D]/40">·</span>
                    <span className="text-[#B5485D] font-medium">Non-Profit</span>
                  </div>
                </div>

                {/* Overlapping photographic proof card */}
                <div className="hidden sm:flex items-center gap-3 absolute -bottom-6 -left-6 bg-[#FFF9F2] p-3 rounded-2xl shadow-lg border border-[#6B1425]/15 max-w-xs">
                  <img
                    src={IMAGES.heroCare}
                    alt="Ruby's Heart outreach worker caring for community members"
                    className="w-14 h-14 rounded-xl object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-left text-xs">
                    <p className="font-semibold text-[#6B1425]">Field Outreach Active</p>
                    <p className="text-[#3A2A2D]/75 text-[11px]">Direct community healthcare & nutrition missions</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          IMPACT COUNTERS SECTION
          Animated count-up on scroll with transparent borders
      ──────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-[#FBF1E6] border-y border-[#6B1425]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Verified Humanitarian Footprint"
            title="Every Number Is a Human Life Restored"
            subtitle="Through generous donors, dedicated local volunteers, and grassroots partnerships, our impact expands across communities each month."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            <StatCounter
              end={28450}
              suffix="+"
              label="Lives Touched"
              detail="Direct medical, nutritional, and material aid recipients [Placeholder]"
            />
            <StatCounter
              end={1280}
              suffix="+"
              label="Dedicated Volunteers"
              detail="Doctors, teachers, nurses, and logistics coordinators [Placeholder]"
            />
            <StatCounter
              end={64}
              suffix="+"
              label="Communities Reached"
              detail="Grassroots towns & villages across Rivers State and beyond [Placeholder]"
            />
            <StatCounter
              end={112}
              suffix="+"
              label="Projects Completed"
              detail="Medical missions, clean water, school drives & relief drops [Placeholder]"
            />
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          WHAT WE DO PREVIEW
          Interactive Cards with hover lift and real photography
      ──────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 bg-[#FFF9F2] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Core Outreach Initiatives"
            title="Comprehensive Care Where It Matters Most"
            subtitle="We focus on four foundational pillars designed to alleviate immediate suffering while creating long-term pathways to independence and dignity."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14">
            {programsPreview.map((prog, index) => {
              const Icon = prog.icon;
              return (
                <div
                  key={index}
                  className="bg-[#FBF1E6] rounded-3xl overflow-hidden border border-[#6B1425]/15 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col group"
                >
                  {/* Photo container */}
                  <div className="relative h-56 sm:h-64 overflow-hidden">
                    <img
                      src={prog.image}
                      alt={prog.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                      <div className="flex items-center gap-2 bg-[#6B1425]/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
                        <Icon className="w-3.5 h-3.5 text-[#E8C9B8]" />
                        <span>{prog.stat}</span>
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-[#6B1425] group-hover:text-[#4A0E1A] transition-colors">
                        {prog.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-[#3A2A2D]/80 leading-relaxed">
                        {prog.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#6B1425]/10 flex items-center justify-between">
                      <button
                        onClick={() => onNavigate('about')}
                        className="text-xs sm:text-sm font-semibold text-[#6B1425] group-hover:text-[#B5485D] inline-flex items-center gap-1.5 transition-colors"
                      >
                        <span>Explore Program Details</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#6B1425] text-[#FFF9F2] font-semibold text-sm hover:bg-[#4A0E1A] transition-colors shadow-md"
            >
              <span>View All Programs & Strategic Approach</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          TESTIMONIAL / BENEFICIARY VOICES
      ──────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 bg-[#FBF1E6] border-t border-[#6B1425]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Voices of Transformation"
            title="Stories That Live In Our Hearts"
            subtitle="Behind every outreach are human lives forever changed. Listen to the words of mothers, students, and local community leaders."
          />

          <div className="mt-12">
            <TestimonialSlider />
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          LATEST STORIES & FIELD REPORTS SECTION
      ──────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 bg-[#FFF9F2] border-t border-[#6B1425]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#B5485D] block mb-2">
                Field Reports & Updates
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#6B1425]">
                Stories From the Heart of Our Missions
              </h2>
            </div>
            <button
              onClick={() => onNavigate('blog')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6B1425] hover:text-[#B5485D] group transition-colors"
            >
              <span>Explore All Stories & Reports</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => onNavigate('blog')}
                className="bg-[#FBF1E6] rounded-3xl overflow-hidden border border-[#6B1425]/15 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="relative h-48 sm:h-52 overflow-hidden bg-stone-100">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-[#6B1425]/90 backdrop-blur-sm px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-[#FFF9F2]">
                      {post.category}
                    </div>
                  </div>
                  <div className="p-6 space-y-2.5">
                    <div className="text-[11px] text-[#3A2A2D]/60 font-medium">
                      {post.publishedAt} · {post.readTimeMinutes} min read
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#6B1425] group-hover:text-[#4A0E1A] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#3A2A2D]/75 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <div className="pt-3 border-t border-[#6B1425]/10 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#6B1425] truncate max-w-[140px]">
                      {post.authorName}
                    </span>
                    <span className="font-semibold text-[#6B1425] group-hover:text-[#B5485D] inline-flex items-center gap-1">
                      <span>Read Story</span>
                      <span>→</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('blog')}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#6B1425] text-[#FFF9F2] font-semibold text-sm hover:bg-[#4A0E1A] transition-colors shadow-md"
            >
              <span>View Full Blog & Share a Story</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          CALL TO ACTION BANNER
          Deep Burgundy (#4A0E1A / #6B1425) with Cream Button
      ──────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-[#6B1425] text-[#FFF9F2] relative overflow-hidden">
        {/* Soft background heart motif watermark */}
        <div className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-white/5 blur-2xl pointer-events-none" />
        <div className="absolute -left-16 -top-16 w-80 h-80 rounded-full bg-black/10 blur-2xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-xs font-semibold tracking-widest uppercase text-[#E8C9B8]">
            <Heart className="w-3.5 h-3.5 fill-current text-[#FBF1E6]" />
            <span>Join Our Mission of Mercy</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#FFF9F2] text-balance">
            Your Compassion Can Bring Tomorrow&apos;s Miracle
          </h2>

          <p className="text-base sm:text-lg text-[#FBF1E6]/90 max-w-2xl mx-auto leading-relaxed">
            Whether you choose to give a one-time donation of ₦5,000, sponsor a child&apos;s academic year, or volunteer your professional skills in our health outreaches, every contribution matters.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={onOpenDonateModal}
              className="w-full sm:w-auto px-9 py-4 rounded-full bg-[#FBF1E6] hover:bg-[#FFF9F2] text-[#6B1425] font-bold text-base tracking-wide shadow-xl transition-all duration-300 flex items-center justify-center gap-2 active:scale-95"
            >
              <Heart className="w-5 h-5 fill-current text-[#6B1425]" />
              <span>Make a Donation Today</span>
            </button>

            <button
              onClick={() => onNavigate('involved')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-transparent hover:bg-white/10 text-[#FFF9F2] border border-[#FBF1E6]/40 font-semibold text-base transition-colors"
            >
              Become a Volunteer
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
