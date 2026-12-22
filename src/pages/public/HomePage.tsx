import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { PublicNavbar } from '../../components/public/PublicNavbar';
import { PublicFooter } from '../../components/public/PublicFooter';
import { ProcessSection } from '../../components/public/ProcessSection';
import { ConfidentialityShowcase } from '../../components/public/ConfidentialityShowcase';
import { PricingSection } from '../../components/public/PricingSection';
import { FaqAccordion } from '../../components/public/FaqAccordion';
import { GlossarySection } from '../../components/public/GlossarySection';
const MedicalPrototypeCanvas = lazy(() =>
  import('../../components/three/MedicalPrototypeCanvas').then((m) => ({
    default: m.MedicalPrototypeCanvas,
  }))
);

const HERO_LINES = [
  'The next medical',
  'breakthrough might already',
  'be in your hands.',
];

export const HomePage: React.FC = () => {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F2ED] text-[#27333A]">
      <PublicNavbar transparentHero />

      {/* 5.2 CINEMATIC HERO SECTION */}
      <section className="relative min-h-[92vh] lg:min-h-[96vh] flex items-center overflow-hidden bg-[#27333A]">
        {/* Local MP4 Background Video with Poster Fallback */}
        <div className="absolute inset-0 overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/images/hero-poster.jpg"
            className="w-full h-full object-cover scale-[1.02] saturate-[0.65] contrast-[0.95] brightness-[0.62]"
          >
            <source src="/media/hero-medical-lab.mp4" type="video/mp4" />
          </video>
          {/* Dark graphite overlay, warm subtle grading & balanced vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(108deg, rgba(39,51,58,0.92) 0%, rgba(39,51,58,0.74) 48%, rgba(57,69,75,0.58) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 74% 48%, rgba(183,125,105,0.08) 0%, rgba(39,51,58,0.48) 85%)',
            }}
          />
        </div>

        {/* Hero Grid */}
        <div className="relative z-10 max-w-[1320px] mx-auto w-full px-5 sm:px-8 pt-28 pb-20 lg:pt-32 lg:pb-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="text-[11px] sm:text-[12px] uppercase tracking-[0.22em] text-[#8FAAB5] font-semibold"
              >
                A MARKETPLACE FOR MEDICAL INNOVATION
              </motion.p>

              <h1 className="mt-5 font-serif text-[38px] sm:text-[52px] lg:text-[60px] leading-[1.06] text-[#F4F2ED]">
                {HERO_LINES.map((line, i) => (
                  <span key={line} className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        delay: 0.14 + i * 0.12,
                        duration: 0.62,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.56, duration: 0.55 }}
                className="mt-6 text-[16px] sm:text-[17.5px] text-[#DFE7E8]/85 leading-relaxed max-w-xl font-light"
              >
                Invendue connects the clinicians who imagine better ways to care with the companies
                capable of bringing those ideas to life.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.72, duration: 0.5 }}
                className="mt-9 flex flex-wrap items-center gap-3.5"
              >
                <Link
                  to="/company/marketplace"
                  className="px-6 py-3.5 rounded-[8px] bg-[#F4F2ED] text-[#27333A] text-[14px] font-medium hover:bg-[#FFFFFF] hover:-translate-y-[1.5px] transition-all inline-flex items-center gap-2 shadow-[0_14px_32px_-12px_rgba(0,0,0,0.45)]"
                >
                  Explore the marketplace
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/clinician/dashboard"
                  className="btn-light-outline px-6 py-3.5 text-[14px]"
                >
                  I&apos;m a clinician inventor
                </Link>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.92, duration: 0.5 }}
                className="mt-7 text-[12.5px] text-[#DFE7E8]/62 tracking-wide"
              >
                A more thoughtful way to discover, evaluate, and advance medical inventions.
              </motion.p>
            </div>

            {/* Right 3D Medical Prototype Centerpiece */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.45, duration: 0.8 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-[14px] border border-[#F4F2ED]/14 bg-[#27333A]/45 backdrop-blur-[3px] p-4 sm:p-5">
                <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.18em] text-[#DFE7E8]/75 mb-2 px-1">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B77D69]" />
                    AN IDEA IN DEVELOPMENT
                  </span>
                  <span className="font-mono text-[#8FAAB5]">REV · 03</span>
                </div>

                {isDesktop ? (
                  <div className="h-[360px] xl:h-[400px] w-full">
                    <Suspense
                      fallback={
                        <div className="h-full w-full rounded-[8px] overflow-hidden relative bg-[#27333A]">
                          <img
                            src="/images/editorial-engineering-bench.jpg"
                            alt="Precision medical prototype assembly"
                            className="w-full h-full object-cover opacity-75"
                          />
                        </div>
                      }
                    >
                      <MedicalPrototypeCanvas mode="hero" exploded />
                    </Suspense>
                  </div>
                ) : (
                  <div className="h-[220px] sm:h-[260px] w-full rounded-[8px] overflow-hidden relative">
                    <img
                      src="/images/editorial-engineering-bench.jpg"
                      alt="Precision medical prototype assembly"
                      className="w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#27333A]/70 via-transparent to-transparent" />
                  </div>
                )}

                <div className="mt-3 pt-3 border-t border-[#F4F2ED]/12 flex items-center justify-between text-[11.5px] text-[#DFE7E8]/72 px-1">
                  <span>Modular Airway Alignment Assembly</span>
                  <span className="text-[#8FAAB5]">Ti-6Al-4V · Ceramic</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Restrained Scroll Indicator */}
        <a
          href="#trust-intro"
          className="hidden sm:inline-flex items-center gap-2 absolute bottom-7 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-[0.2em] text-[#DFE7E8]/60 hover:text-[#F4F2ED] transition-colors z-10"
        >
          <span>Scroll</span>
          <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </section>

      {/* 5.3 TRUST INTRODUCTION SECTION */}
      <section id="trust-intro" className="py-24 sm:py-32 bg-[#F4F2ED]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6"
            >
              <div className="rounded-[12px] overflow-hidden border border-[#27333A]/10 bg-[#E6E0D6]">
                <img
                  src="/images/editorial-clinician-prototype.jpg"
                  alt="Clinician inspecting a precision medical prototype"
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <p className="mt-3 text-[12px] text-[#617B86] tracking-wide">
                Clinical observation often identifies mechanical improvements years before industry
                roadmaps do.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#617B86] font-semibold">
                WHY INVENDUE EXISTS
              </p>
              <h2 className="mt-3 font-serif text-[34px] sm:text-[46px] leading-[1.08] text-[#27333A]">
                Good ideas deserve a path forward.
              </h2>
              <p className="mt-5 text-[15.5px] text-[#39454B] leading-relaxed">
                Some of the most practical advances in healthcare begin in an operating room,
                emergency bay, or intensive care unit — imagined by the clinicians who encounter
                unmet problems every day. Yet turning a bedside insight into a regulated medical
                device rarely has a discreet, structured pathway.
              </p>
              <p className="mt-4 text-[15.5px] text-[#39454B] leading-relaxed">
                Invendue gives verified clinician inventors a confidential venue to present
                anonymous invention summaries while maintaining absolute command over who receives
                technical documentation, prototypes, and CAD models.
              </p>

              <div className="mt-10 divide-y divide-[#27333A]/14 border-y border-[#27333A]/14">
                {[
                  {
                    index: '01',
                    text: 'Built around clinician-led innovation.',
                  },
                  {
                    index: '02',
                    text: 'Designed for confidential discovery.',
                  },
                  {
                    index: '03',
                    text: 'Connected to medical device industry partners.',
                  },
                ].map((pt) => (
                  <div key={pt.index} className="py-4 flex items-center gap-5">
                    <span className="text-[11px] font-mono text-[#B77D69]">{pt.index}</span>
                    <span className="text-[15px] font-medium text-[#27333A]">{pt.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5.4 HOW THE MARKETPLACE WORKS */}
      <ProcessSection />

      {/* 5.5 TWO-SIDED MARKETPLACE SECTION */}
      <section className="py-24 sm:py-28 bg-[#FFFFFF] border-t border-[#27333A]/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-12">
          {/* Panel 1: For Clinician Inventors (Warm Stone / Editorial Asymmetric) */}
          <div
            id="for-clinicians"
            className="scroll-mt-24 grid lg:grid-cols-12 rounded-[14px] overflow-hidden border border-[#27333A]/12 bg-[#F4F2ED]"
          >
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#B77D69] font-semibold">
                  FOR CLINICIAN INVENTORS
                </p>
                <h2 className="mt-3 font-serif text-[32px] sm:text-[40px] leading-[1.1] text-[#27333A]">
                  Your clinical experience could inspire what&apos;s next.
                </h2>

                <ul className="mt-8 space-y-3.5 text-[14.5px] text-[#39454B]">
                  {[
                    'Submit invention ideas.',
                    'Maintain control over confidential information.',
                    'Review company introduction requests.',
                    'Choose whether to connect.',
                    'Control which files are released and to whom.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="h-4 w-4 text-[#617B86] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Link
                  to="/register/clinician"
                  className="btn-primary px-6 py-3.5 text-[13.5px]"
                >
                  Share your invention
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/clinician/dashboard"
                  className="btn-secondary px-5 py-3.5 text-[13.5px]"
                >
                  Open clinician demo
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 min-h-[300px] bg-[#E6E0D6]">
              <img
                src="/images/editorial-clinician-panel.jpg"
                alt="Clinician reviewing medical invention documentation"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Panel 2: For Medical Device Companies (Deep Graphite Contrasting Editorial Panel) */}
          <div
            id="for-companies"
            className="scroll-mt-24 grid lg:grid-cols-12 rounded-[14px] overflow-hidden border border-[#27333A] bg-[#27333A] text-[#F4F2ED]"
          >
            <div className="lg:col-span-5 min-h-[300px] order-2 lg:order-1 bg-[#39454B]">
              <img
                src="/images/editorial-company-panel.jpg"
                alt="Medical device R&D engineers evaluating a prototype"
                loading="lazy"
                className="w-full h-full object-cover opacity-92"
              />
            </div>

            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between order-1 lg:order-2">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#8FAAB5] font-semibold">
                  FOR MEDICAL DEVICE COMPANIES
                </p>
                <h2 className="mt-3 font-serif text-[32px] sm:text-[40px] leading-[1.1] text-[#F4F2ED]">
                  Discover ideas from the people closest to care.
                </h2>

                <ul className="mt-8 space-y-3.5 text-[14.5px] text-[#DFE7E8]/88">
                  {[
                    'Browse anonymous inventions.',
                    'Explore product categories.',
                    'Request introductions.',
                    'Connect with inventors after acceptance.',
                    'Access authorized invention materials after signing an NDA.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="h-4 w-4 text-[#8FAAB5] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Link
                  to="/company/marketplace"
                  className="px-6 py-3.5 rounded-[8px] bg-[#F4F2ED] text-[#27333A] text-[13.5px] font-medium hover:bg-[#FFFFFF] transition-all inline-flex items-center gap-2"
                >
                  Explore opportunities
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/register/company"
                  className="btn-light-outline px-5 py-3.5 text-[13.5px]"
                >
                  Register company
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5.6 CONFIDENTIALITY FEATURE SHOWCASE */}
      <ConfidentialityShowcase />

      {/* 5.7 PRICING SECTION */}
      <PricingSection />

      {/* 5.8 FAQ */}
      <FaqAccordion />

      {/* 5.9 GLOSSARY */}
      <GlossarySection />

      {/* 5.10 FOOTER */}
      <PublicFooter />
    </div>
  );
};
