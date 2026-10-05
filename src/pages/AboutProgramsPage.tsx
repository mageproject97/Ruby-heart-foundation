import React from 'react';
import { motion } from 'motion/react';
import {
  Heart,
  Eye,
  Target,
  Sparkles,
  ShieldCheck,
  Award,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  PieChart,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PageId } from '../components/Navbar';
import { IMAGES } from '../assets/imageAssets';

interface AboutProgramsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenDonateModal: () => void;
}

export const AboutProgramsPage: React.FC<AboutProgramsPageProps> = ({
  onNavigate,
  onOpenDonateModal,
}) => {
  const coreValues = [
    {
      title: 'Compassion',
      desc: 'Approaching every human being with deep empathy, active listening, and unconditional warmth without judgment.',
    },
    {
      title: 'Care',
      desc: 'Going beyond transactional charity to deliver continuous, thoughtful care that nurtures health, safety, and self-worth.',
    },
    {
      title: 'Impact',
      desc: 'Focusing on verified, enduring results that uplift families out of vulnerability and establish sustainable pathways.',
    },
    {
      title: 'Integrity',
      desc: 'Uncompromising transparency and stewardship in managing every donation, partner grant, and community resource.',
    },
    {
      title: 'Dignity',
      desc: 'Respecting the agency, heritage, and pride of the individuals and communities we have the honor to serve.',
    },
  ];

  const detailedPrograms = [
    {
      id: 'healthcare',
      tag: 'Program 01',
      title: 'Community Healthcare & Mobile Clinics',
      image: IMAGES.programHealth,
      description:
        'Healthcare is a fundamental human right, yet thousands in rural and peri-urban settlements lack access to basic diagnostics and essential medication. Ruby’s Heart Foundation organizes recurring field health camps bringing volunteer doctors, pediatricians, pharmacists, and nurses directly to community doorsteps.',
      whoWeHelp: 'Underserved families, nursing mothers, infants, and seniors managing chronic conditions.',
      howWeHelp: [
        'Free blood pressure, glucose, and malaria testing with immediate medications.',
        'Maternal and neonatal care packages with clean delivery kits.',
        'Eyecare screenings with prescription glasses distribution.',
        'Continuous medication refills and referral sponsorship for urgent surgical cases.',
      ],
    },
    {
      id: 'education',
      tag: 'Program 02',
      title: 'Education, Literacy & Youth Empowerment',
      image: IMAGES.programEdu,
      description:
        'Education breaks generational cycles of hardship. Through our school sponsorship and literacy outreaches, we eliminate economic barriers preventing bright, eager children from attending and staying in school.',
      whoWeHelp: 'Orphans, vulnerable children from low-income homes, and promising girls in underserved communities.',
      howWeHelp: [
        'Direct tuition payment and exam fees covering full academic years.',
        'Distribution of backpacks, complete exercise books, writing materials, and sturdy footwear.',
        'After-school reading clubs, mentorship circles, and foundational digital literacy training.',
        'Teacher support and basic classroom library refurbishment.',
      ],
    },
    {
      id: 'community-relief',
      tag: 'Program 03',
      title: 'Emergency Community Relief & Nutrition Outreaches',
      image: IMAGES.programRelief,
      description:
        'In moments of acute distress, seasonal hardship, or economic strain, immediate nutritional assistance restores immediate stability. Our relief caravans deliver wholesome, dignified food hampers directly to households in need.',
      whoWeHelp: 'Single mothers, elderly citizens without family support, and flood/displacement-affected communities.',
      howWeHelp: [
        'Staple food hampers containing rice, beans, garri, clean cooking oil, and nutritious proteins.',
        'Clean drinking water distribution and sanitation hygiene kits.',
        'Emergency response bundles during severe rainy season riverine floods.',
        'Door-to-door welfare checks for homebound elders.',
      ],
    },
    {
      id: 'women-children',
      tag: 'Program 04',
      title: 'Widows & Women Economic Upliftment',
      image: IMAGES.programWomen,
      description:
        'When you empower a woman, you uplift an entire community. Our economic inclusion program offers vocational skills training, micro-business starter grants, and financial mentorship to women striving to support their households independently.',
      whoWeHelp: 'Widows, young mothers, and women breadwinners seeking micro-enterprise stability.',
      howWeHelp: [
        'Practical vocational bootcamps (tailoring, baking, soapcraft, agro-processing).',
        'Direct non-refundable micro-capital grants to start or restock small trade kiosks.',
        'Financial literacy workshops and peer support saving circles.',
        'Legal advocacy and psycho-social counseling support.',
      ],
    },
  ];

  const approachSteps = [
    {
      step: '01',
      title: 'Identify Need',
      desc: 'Our field team conducts thorough on-the-ground needs assessments alongside local community elders and health workers to pinpoint acute gaps.',
    },
    {
      step: '02',
      title: 'Plan & Resource',
      desc: 'We design tailored intervention strategies, procure verified medical and food supplies locally, and mobilize vetted professional volunteers.',
    },
    {
      step: '03',
      title: 'Deliver with Dignity',
      desc: 'Outreaches are conducted with deep cultural respect, orderly distribution protocols, and zero fees charged to beneficiaries.',
    },
    {
      step: '04',
      title: 'Follow-Up & Sustain',
      desc: 'We monitor long-term health outcomes, verify school attendance, and evaluate family self-sufficiency to ensure lasting transformation.',
    },
  ];

  const teamMembers = [
    {
      name: "Ruby [Founder's Surname]",
      role: 'Founder & Visionary President',
      bio: 'Lifelong advocate for community welfare, passionate humanitarian, and champion for vulnerable children and women.',
      badge: 'Leadership [Placeholder]',
    },
    {
      name: 'Dr. Chidi Okonkwo',
      role: 'Director of Healthcare Operations',
      bio: 'Public health physician with 15+ years experience coordinating rural primary health missions across the Niger Delta.',
      badge: 'Medical Lead [Placeholder]',
    },
    {
      name: 'Mrs. Amina Danjuma',
      role: 'Head of Education & Youth Initiatives',
      bio: 'Education strategist dedicated to expanding classroom access and mentorship for girls in underserved settlements.',
      badge: 'Education Lead [Placeholder]',
    },
    {
      name: 'Barrister Nkemdilim Peters',
      role: 'Legal Compliance & Governance Trustee',
      bio: 'Human rights attorney ensuring strict compliance, non-profit ethical standards, and community safeguarding.',
      badge: 'Governance [Placeholder]',
    },
  ];

  const fundBreakdown = [
    { category: 'Direct Outreach & Beneficiary Programs', percentage: 84, color: '#6B1425' },
    { category: 'Emergency Relief & Field Logistics', percentage: 10, color: '#B5485D' },
    { category: 'Governance, Auditing & Administrative Stewardship', percentage: 6, color: '#E8C9B8' },
  ];

  return (
    <div className="pt-24 pb-20">
      {/* ────────────────────────────────────────────────────────
          PAGE HEADER WITH BREADCRUMB
      ──────────────────────────────────────────────────────── */}
      <section className="bg-[#FBF1E6] py-14 sm:py-20 border-b border-[#6B1425]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#B5485D] mb-4">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-[#6B1425] transition-colors"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#3A2A2D]/60 font-semibold">About & Programs</span>
          </nav>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#6B1425] text-balance"
          >
            Rooted in Love. Driven by Purpose.
          </motion.h1>

          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-[#3A2A2D]/80 leading-relaxed">
            Discover the heart behind our foundation, our core tenets, and the comprehensive outreach programs creating real, measurable change across our communities.
          </p>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          OUR STORY SECTION
      ──────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 bg-[#FFF9F2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-12">
              <SectionHeading
                label="Our Inception & Heartbeat"
                title="The Story of Ruby's Heart Foundation"
                subtitle="Born from a personal journey of compassion and an unwavering commitment to never look away from human distress."
                align="center"
              />

              <div className="mt-10 space-y-6 text-base sm:text-lg leading-relaxed text-[#3A2A2D]/85 max-w-3xl mx-auto font-normal">
                <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#6B1425]">
                  Ruby&apos;s Heart Foundation was founded on a simple yet profound premise: that genuine human compassion is not an abstract sentiment, but an active, hands-on duty to protect and uplift our neighbors. Seeing families struggle without basic medical treatments, watching bright young pupils forced out of classrooms for lack of simple notebooks, and witnessing resilient widows facing hardship with quiet dignity sparked an undeniable calling to create a formal sanctuary of hope.
                </p>

                <p>
                  What started as small, personal visits to rural clinics and community squares has blossomed into a trusted non-profit foundation. We are anchored in the Niger Delta—headquartered in Port Harcourt, Rivers State, Nigeria—with outreach tentacles reaching wherever the need is greatest.
                </p>

                <div className="p-6 bg-[#FBF1E6] rounded-2xl border-l-4 border-[#6B1425] italic font-serif text-xl sm:text-2xl text-[#6B1425] my-6">
                  &ldquo;To touch a human life with compassion is to whisper to that soul: you are seen, you matter, and you are never alone.&rdquo;
                </div>

                <p>
                  Today, Ruby&apos;s Heart Foundation operates with rigorous governance, partnering with medical professionals, educators, and generous donors globally. Every project is executed with dignity-first principles—ensuring that every recipient feels honored, respected, and uplifted.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          MISSION, VISION & CORE VALUES
      ──────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 bg-[#FBF1E6] border-y border-[#6B1425]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Mission Card */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#FFF9F2] border border-[#6B1425]/15 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#6B1425]/10 text-[#6B1425] flex items-center justify-center">
                <Target className="w-6 h-6 text-[#6B1425]" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B5485D] block">
                Our Solemn Mission
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#6B1425]">
                Compassionate Action, Tangible Relief
              </h3>
              <p className="text-base text-[#3A2A2D]/80 leading-relaxed">
                To mobilize medical expertise, educational resources, and emergency community aid to uplift marginalized families, giving every child, woman, and vulnerable individual the tools and dignity to thrive.
              </p>
            </div>

            {/* Vision Card */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#FFF9F2] border border-[#6B1425]/15 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#6B1425]/10 text-[#6B1425] flex items-center justify-center">
                <Eye className="w-6 h-6 text-[#6B1425]" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B5485D] block">
                Our Long-Term Vision
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#6B1425]">
                Dignified, Thriving Communities
              </h3>
              <p className="text-base text-[#3A2A2D]/80 leading-relaxed">
                A world where socioeconomic barriers no longer dictate a child&apos;s education or a mother&apos;s health—where every community is enveloped in a resilient circle of compassion and shared human care.
              </p>
            </div>
          </div>

          <SectionHeading
            label="What Guides Us"
            title="Our Five Core Pillars"
            subtitle="These values govern every decision, grant allocation, volunteer outreach, and community engagement."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-12">
            {coreValues.map((val, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-[#FFF9F2] border border-[#6B1425]/15 text-center flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all"
              >
                <div>
                  <span className="w-8 h-8 rounded-full bg-[#6B1425] text-[#FFF9F2] text-xs font-bold flex items-center justify-center mx-auto mb-3">
                    0{index + 1}
                  </span>
                  <h4 className="font-serif text-xl font-bold text-[#6B1425] mb-2">
                    {val.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#3A2A2D]/80 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          PROGRAMS IN DETAIL (ALTERNATING LEFT / RIGHT)
      ──────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 bg-[#FFF9F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          <SectionHeading
            label="In-Depth Outreach Programs"
            title="Strategic Interventions for Lasting Change"
            subtitle="Explore how our targeted initiatives operate on the frontlines to serve those most vulnerable."
          />

          {detailedPrograms.map((prog, index) => {
            const isEven = index % 2 === 1;
            return (
              <div
                key={prog.id}
                id={prog.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                  isEven ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Photo Side */}
                <div
                  className={`lg:col-span-6 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#6B1425]/15 group">
                    <img
                      src={prog.image}
                      alt={prog.title}
                      className="w-full h-[380px] sm:h-[440px] object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-[#6B1425]/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#FFF9F2]">
                      {prog.tag}
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div
                  className={`lg:col-span-6 space-y-6 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#B5485D]">
                    Outreach Specification
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#6B1425]">
                    {prog.title}
                  </h3>
                  <p className="text-base text-[#3A2A2D]/85 leading-relaxed">
                    {prog.description}
                  </p>

                  <div className="p-4 bg-[#FBF1E6] rounded-2xl border border-[#6B1425]/10">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#6B1425] block mb-1">
                      Who We Help:
                    </span>
                    <p className="text-xs sm:text-sm text-[#3A2A2D]/80">
                      {prog.whoWeHelp}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#6B1425] block">
                      How We Deliver:
                    </span>
                    <ul className="space-y-2">
                      {prog.howWeHelp.map((point, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3A2A2D]/80">
                          <CheckCircle2 className="w-4 h-4 text-[#B5485D] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={onOpenDonateModal}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6B1425] hover:bg-[#4A0E1A] text-[#FFF9F2] text-xs sm:text-sm font-semibold transition-colors shadow-sm"
                    >
                      <Heart className="w-4 h-4 fill-current text-[#FBF1E6]" />
                      <span>Sponsor this Initiative</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          OUR APPROACH TIMELINE
      ──────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 bg-[#FBF1E6] border-t border-[#6B1425]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Field Methodology"
            title="Our 4-Step Humanitarian Approach"
            subtitle="How we ensure every outreach project is ethically planned, effectively distributed, and systematically verified."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16 relative">
            {approachSteps.map((step, index) => (
              <div
                key={step.step}
                className="relative bg-[#FFF9F2] p-8 rounded-3xl border border-[#6B1425]/15 flex flex-col justify-between hover:shadow-lg transition-all"
              >
                <div>
                  <div className="font-serif text-4xl sm:text-5xl font-bold text-[#6B1425]/30 mb-3 tabular-nums">
                    {step.step}
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-[#6B1425] mb-2">
                    {step.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#3A2A2D]/80 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          TRANSPARENCY & ACCOUNTABILITY BLOCK
          Animated Progress / Donation Breakdown
      ──────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 bg-[#FFF9F2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FBF1E6] rounded-3xl p-8 sm:p-12 border border-[#6B1425]/15 shadow-sm">
            <div className="max-w-2xl mx-auto text-center space-y-4 mb-10">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B5485D]">
                <ShieldCheck className="w-4 h-4" />
                <span>Financial Stewardship</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#6B1425]">
                Transparency & Every Naira Accounted
              </h3>
              <p className="text-sm sm:text-base text-[#3A2A2D]/80">
                We maintain an unyielding commitment to donor accountability. Annual audit reports and project receipts are meticulously archived.
              </p>
            </div>

            {/* Breakdown Bars */}
            <div className="space-y-6 max-w-xl mx-auto">
              {fundBreakdown.map((item, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-semibold text-[#3A2A2D]">
                      {item.category}
                    </span>
                    <span className="font-bold text-[#6B1425] tabular-nums">
                      {item.percentage}%
                    </span>
                  </div>
                  <div className="w-full h-3.5 bg-[#FFF9F2] rounded-full overflow-hidden border border-[#6B1425]/15 p-0.5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: idx * 0.2 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-10">
              <p className="text-xs text-[#3A2A2D]/60 max-w-md mx-auto italic">
                Verified independently by certified chartered auditors. Copies of annual financial returns are available upon written request.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          TEAM / BOARD OF TRUSTEES SECTION
      ──────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 bg-[#FBF1E6] border-t border-[#6B1425]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Passionate Stewardship"
            title="Leadership & Board of Trustees"
            subtitle="Meet the devoted humanitarians and professionals guiding the mission with integrity and compassionate foresight."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-[#FFF9F2] rounded-3xl p-6 sm:p-8 text-center border border-[#6B1425]/15 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Circular Avatar Placeholder with heart monogram */}
                  <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-full bg-[#6B1425]/10 border-2 border-[#6B1425] flex items-center justify-center text-[#6B1425] mb-5 shadow-sm">
                    <span className="font-serif text-2xl sm:text-3xl font-bold">
                      {member.name.charAt(0)}
                    </span>
                  </div>

                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B5485D] block mb-1">
                    {member.badge}
                  </span>

                  <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#6B1425]">
                    {member.name}
                  </h4>

                  <p className="text-xs font-medium text-[#3A2A2D]/70 mt-1 mb-3">
                    {member.role}
                  </p>

                  <p className="text-xs sm:text-sm text-[#3A2A2D]/80 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutProgramsPage;
