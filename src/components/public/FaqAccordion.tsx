import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/publicContent';

export const FaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 sm:py-28 bg-[#FFFFFF] border-t border-[#27333A]/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#617B86] font-semibold">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="mt-3 font-serif text-[34px] sm:text-[42px] leading-[1.1] text-[#27333A]">
              Clarity before commitment.
            </h2>
            <p className="mt-4 text-[14.5px] text-[#39454B] leading-relaxed">
              Plain-English answers on anonymity, billing timing, invention-specific NDAs, and
              clinician-controlled file disclosure.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#27333A]/12 border-y border-[#27333A]/12">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-6 text-left group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[16px] sm:text-[17px] font-medium text-[#27333A] group-hover:text-[#617B86] transition-colors">
                      {item.question}
                    </span>
                    <span
                      className={`h-8 w-8 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'border-[#27333A] bg-[#27333A] text-[#F4F2ED]'
                          : 'border-[#27333A]/20 text-[#27333A]'
                      }`}
                    >
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3.5 pr-10 text-[14.5px] text-[#39454B] leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
