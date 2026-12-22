import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useMarketplace();

  return (
    <div
      className="fixed bottom-5 right-5 z-[90] flex flex-col gap-2.5 w-[calc(100vw-2.5rem)] max-w-sm pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto rounded-[10px] border border-[#27333A]/15 bg-[#FFFFFF] p-4 shadow-[0_14px_34px_-12px_rgba(39,51,58,0.22)] flex items-start gap-3"
          >
            <div className="mt-0.5 shrink-0">
              {toast.tone === 'success' ? (
                <CheckCircle2 className="h-4 w-4 text-[#617B86]" />
              ) : toast.tone === 'warning' ? (
                <AlertTriangle className="h-4 w-4 text-[#B77D69]" />
              ) : (
                <Info className="h-4 w-4 text-[#617B86]" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold text-[#27333A] leading-snug">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-[12px] text-[#39454B]/80 leading-relaxed">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="p-1 text-[#39454B]/60 hover:text-[#27333A] rounded transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
