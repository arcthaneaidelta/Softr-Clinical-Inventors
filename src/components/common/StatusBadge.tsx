import React from 'react';

interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'sm' }) => {
  const normalized = status.toLowerCase();

  let style = 'bg-[#E6E0D6]/70 text-[#27333A] border-[#27333A]/12';

  if (
    normalized.includes('published') ||
    normalized.includes('verified') ||
    normalized.includes('fully signed') ||
    normalized.includes('active') ||
    normalized.includes('granted') ||
    normalized.includes('approved') ||
    normalized.includes('accepted') ||
    normalized.includes('authorized')
  ) {
    style = 'bg-[#DFE7E8] text-[#27333A] border-[#617B86]/30';
  } else if (
    normalized.includes('pending') ||
    normalized.includes('awaiting') ||
    normalized.includes('additional') ||
    normalized.includes('not initiated')
  ) {
    style = 'bg-[#B77D69]/14 text-[#845242] border-[#B77D69]/32';
  } else if (
    normalized.includes('declined') ||
    normalized.includes('rejected') ||
    normalized.includes('revoked') ||
    normalized.includes('cancelled') ||
    normalized.includes('expired')
  ) {
    style = 'bg-[#27333A]/8 text-[#39454B] border-[#27333A]/20';
  } else if (normalized.includes('locked') || normalized.includes('not granted') || normalized.includes('paused')) {
    style = 'bg-[#E6E0D6] text-[#39454B] border-[#27333A]/15';
  }

  const padding = size === 'sm' ? 'px-2.5 py-0.5 text-[11px]' : 'px-3 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border font-medium tracking-wide ${padding} ${style}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          normalized.includes('pending') || normalized.includes('awaiting')
            ? 'bg-[#B77D69]'
            : normalized.includes('published') ||
                normalized.includes('verified') ||
                normalized.includes('fully signed') ||
                normalized.includes('active') ||
                normalized.includes('granted') ||
                normalized.includes('accepted') ||
                normalized.includes('approved')
              ? 'bg-[#617B86]'
              : 'bg-[#39454B]/50'
        }`}
      />
      {status}
    </span>
  );
};
