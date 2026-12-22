import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SESSION_KEY = 'invendue_loader_seen_v1';

interface BrandedLoaderProps {
  onComplete: () => void;
}

export const BrandedLoader: React.FC<BrandedLoaderProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      if (typeof window === 'undefined') return false;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }

    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1550);

    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F4F2ED] px-6"
          role="status"
          aria-label="Loading Invendue"
        >
          <div className="flex flex-col items-center max-w-md w-full text-center">
            {/* Horizontal mask reveal of INVENDUE wordmark */}
            <div className="overflow-hidden">
              <motion.div
                initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.3 }}
                animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
                transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-[34px] sm:text-[42px] tracking-[0.28em] text-[#27333A] pl-[0.28em]"
              >
                INVENDUE
              </motion.div>
            </div>

            {/* Thin mineral-blue expanding line */}
            <div className="mt-4 w-48 h-[1px] bg-[#27333A]/10 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.35, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-[#617B86]"
              />
            </div>

            {/* Three tiny geometric elements: clinician, invention, industry */}
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.62, duration: 0.35 }}
              className="mt-5 flex items-center gap-3"
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#617B86]" title="Clinician" />
              <span className="h-[1px] w-4 bg-[#27333A]/20" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#B77D69]" title="Invention" />
              <span className="h-[1px] w-4 bg-[#27333A]/20" />
              <span className="h-1.5 w-1.5 bg-[#27333A]" title="Industry" />
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.78, duration: 0.42 }}
              className="mt-4 text-[14px] italic text-[#39454B]/80 font-light tracking-wide"
            >
              Where clinical ideas find their next chapter.
            </motion.p>

            {/* Subtle progress indicator */}
            <div className="mt-8 w-28 h-[2px] rounded-full bg-[#E6E0D6] overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.25, duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-[#27333A]/70"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
