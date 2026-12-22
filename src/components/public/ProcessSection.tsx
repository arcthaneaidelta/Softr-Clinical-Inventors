import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileUp, Search, Handshake, ShieldCheck } from 'lucide-react';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Share your invention.',
    summary: 'Clinicians submit an idea and provide supporting information.',
    detail:
      'Public listing details remain strictly anonymous, while technical drawings, prototype footage, and CAD assemblies stay sealed inside your private invention vault.',
    image: '/images/editorial-clinician-panel.jpg',
    caption: 'Private submission & credential verification',
    icon: FileUp,
  },
  {
    number: '02',
    title: 'Discover opportunities.',
    summary: 'Medical device companies browse anonymous invention listings.',
    detail:
      'R&D leaders and licensing teams filter verified clinical concepts by specialty, category, and development stage — without seeing clinician names or hospital affiliations.',
    image: '/images/editorial-company-panel.jpg',
    caption: 'Anonymous discovery across clinical specialties',
    icon: Search,
  },
  {
    number: '03',
    title: 'Connect by invitation.',
    summary: 'Companies request introductions, and clinicians decide whether to accept.',
    detail:
      'Every request includes the company’s profile and collaboration intent. Clinicians choose freely whether to accept or decline, and companies pay only after acceptance.',
    image: '/images/editorial-clinician-prototype.jpg',
    caption: 'Clinician-approved introduction requests',
    icon: Handshake,
  },
  {
    number: '04',
    title: 'Explore under confidentiality.',
    summary:
      'After acceptance, both parties complete the invention-specific NDA before selected confidential files are released.',
    detail:
      'Release materials in controlled stages — overview first, prototype video second, CAD last — with independent permissions per company and complete activity logging.',
    image: '/images/editorial-engineering-bench.jpg',
    caption: 'Invention-specific NDA & staged file release',
    icon: ShieldCheck,
  },
];

export const ProcessSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Subtle scroll-linked progression while passing through section on desktop
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const handleScroll = () => {
      if (window.innerWidth < 1024 || hoveredIndex !== null) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      if (rect.top < viewH * 0.65 && rect.bottom > viewH * 0.25) {
        const progress = Math.min(
          0.999,
          Math.max(0, (viewH * 0.55 - rect.top) / (rect.height * 0.72))
        );
        const idx = Math.min(3, Math.floor(progress * 4));
        setActiveIndex(idx);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hoveredIndex]);

  const displayedIndex = hoveredIndex ?? activeIndex;
  const activeStep = PROCESS_STEPS[displayedIndex];

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-28 bg-[#F4F2ED] border-t border-[#27333A]/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#617B86] font-semibold">
            HOW THE MARKETPLACE WORKS
          </p>
          <h2 className="mt-3 font-serif text-[34px] sm:text-[46px] leading-[1.08] text-[#27333A]">
            From clinical insight to industry opportunity.
          </h2>
        </div>

        {/* Desktop horizontal connecting track */}
        <div className="hidden lg:block mb-10">
          <div className="relative">
            <div className="absolute top-4 left-0 right-0 h-[1px] bg-[#27333A]/15" />
            <motion.div
              className="absolute top-4 left-0 h-[2px] bg-[#617B86]"
              animate={{ width: `${((displayedIndex + 1) / 4) * 100}%` }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="grid grid-cols-4 gap-6 relative z-10">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === displayedIndex;
                const isPassed = idx <= displayedIndex;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className="text-left group pt-0 focus:outline-none"
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <span
                        className={`h-8 w-8 rounded-full border flex items-center justify-center text-[11px] font-mono transition-all ${
                          isActive
                            ? 'bg-[#27333A] text-[#F4F2ED] border-[#27333A]'
                            : isPassed
                              ? 'bg-[#DFE7E8] text-[#27333A] border-[#617B86]'
                              : 'bg-[#F4F2ED] text-[#39454B]/70 border-[#27333A]/20'
                        }`}
                      >
                        {step.number}
                      </span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#B77D69]" />
                      )}
                    </div>
                    <h3
                      className={`font-serif text-[21px] leading-snug transition-colors ${
                        isActive ? 'text-[#27333A]' : 'text-[#27333A]/65 group-hover:text-[#27333A]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] text-[#39454B]/85 leading-relaxed">
                      {step.summary}
                    </p>
                    <div
                      className={`mt-3 overflow-hidden transition-all duration-300 ${
                        isActive ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <p className="text-[12.5px] text-[#617B86] leading-relaxed border-t border-[#27333A]/10 pt-2.5">
                        {step.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic supporting editorial visual */}
          <div className="mt-10 grid grid-cols-12 gap-8 items-center rounded-[12px] border border-[#27333A]/10 bg-[#FFFFFF] p-6">
            <div className="col-span-7 overflow-hidden rounded-[8px] h-[320px] bg-[#E6E0D6]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeStep.image}
                  src={activeStep.image}
                  alt={activeStep.caption}
                  initial={{ opacity: 0.25, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.35 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
            <div className="col-span-5 pr-4">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#B77D69] font-semibold">
                <activeStep.icon className="h-4 w-4" />
                Step {activeStep.number}
              </div>
              <h3 className="mt-3 font-serif text-[28px] text-[#27333A] leading-tight">
                {activeStep.title}
              </h3>
              <p className="mt-3 text-[14.5px] text-[#39454B] leading-relaxed">
                {activeStep.detail}
              </p>
              <p className="mt-6 text-[12px] text-[#617B86] border-t border-[#27333A]/10 pt-4">
                {activeStep.caption}
              </p>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet vertical timeline */}
        <div className="lg:hidden space-y-6 relative before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-[1px] before:bg-[#27333A]/15">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="relative pl-12">
              <span className="absolute left-0 top-0 h-8 w-8 rounded-full bg-[#27333A] text-[#F4F2ED] text-[11px] font-mono flex items-center justify-center">
                {step.number}
              </span>
              <div className="rounded-[10px] border border-[#27333A]/10 bg-[#FFFFFF] p-5">
                <h3 className="font-serif text-[22px] text-[#27333A]">{step.title}</h3>
                <p className="mt-1.5 text-[14px] text-[#27333A]/85">{step.summary}</p>
                <p className="mt-2 text-[13px] text-[#39454B]/80 leading-relaxed">{step.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
