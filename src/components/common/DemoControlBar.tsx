import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  ChevronUp,
  ChevronDown,
  RotateCcw,
  ArrowLeftRight,
  Compass,
  Stethoscope,
  Building2,
  ShieldCheck,
  Globe,
  CheckCircle2,
} from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';
import { AccountId } from '../../types/marketplace';

export const DemoControlBar: React.FC = () => {
  const { demoAccounts, activeAccount, switchAccount, resetDemoData } = useMarketplace();
  const [open, setOpen] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSelectAccount = (accountId: AccountId, defaultRoute: string) => {
    switchAccount(accountId);
    setOpen(false);
    navigate(defaultRoute);
  };

  const getRoleIcon = (role: string) => {
    if (role === 'clinician') return <Stethoscope className="h-3.5 w-3.5 text-[#617B86]" />;
    if (role === 'company') return <Building2 className="h-3.5 w-3.5 text-[#617B86]" />;
    return <ShieldCheck className="h-3.5 w-3.5 text-[#B77D69]" />;
  };

  const isPublic =
    !location.pathname.startsWith('/clinician') &&
    !location.pathname.startsWith('/company') &&
    !location.pathname.startsWith('/admin');

  return (
    <div className="fixed bottom-4 left-4 z-[70] flex flex-col items-start gap-2">
      {/* Guided walkthrough drawer */}
      {showGuide && (
        <div className="w-[320px] sm:w-[360px] rounded-[12px] border border-[#27333A]/15 bg-[#FFFFFF] p-4 shadow-[0_20px_50px_-15px_rgba(39,51,58,0.28)]">
          <div className="flex items-center justify-between pb-2.5 border-b border-[#27333A]/10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                Guided Demo Journey
              </p>
              <p className="text-[13px] font-semibold text-[#27333A] mt-0.5">
                Explore both sides of the same workflow
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="text-xs text-[#617B86] hover:text-[#27333A] px-2 py-1"
            >
              Close
            </button>
          </div>

          <ol className="mt-3 space-y-2.5 text-[12px] text-[#39454B]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 text-[#617B86] shrink-0" />
              <span>
                <strong>Admin:</strong> Approve pending clinician credentials or{' '}
                <em>Adjustable Surgical Instrument Holder</em>.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 text-[#617B86] shrink-0" />
              <span>
                <strong>MedAxis Technologies:</strong> Browse anonymous listings, request an
                introduction, or view released files for <em>Adaptive Airway Positioning Device</em>.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 text-[#617B86] shrink-0" />
              <span>
                <strong>Dr. Olivia Morgan:</strong> Accept pending requests, sign NDAs, and release
                additional CAD/DWG files in stages.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 text-[#B77D69] shrink-0" />
              <span>
                <strong>NovaMed Devices:</strong> Activate a founding subscription on an accepted
                intro, and verify MedAxis’s released files stay strictly locked for NovaMed.
              </span>
            </li>
          </ol>

          <div className="mt-3.5 pt-3 border-t border-[#27333A]/10 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setShowGuide(false);
                navigate('/');
              }}
              className="text-[12px] font-medium text-[#617B86] hover:text-[#27333A] inline-flex items-center gap-1"
            >
              <Globe className="h-3.5 w-3.5" />
              Public site
            </button>
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                setShowGuide(false);
              }}
              className="text-[12px] font-medium text-[#B77D69] hover:text-[#27333A] inline-flex items-center gap-1"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset demo state
            </button>
          </div>
        </div>
      )}

      {/* Account switcher menu */}
      {open && (
        <div className="w-[300px] sm:w-[320px] rounded-[12px] border border-[#27333A]/15 bg-[#FFFFFF] p-2.5 shadow-[0_20px_50px_-15px_rgba(39,51,58,0.28)]">
          <div className="px-2.5 py-2 border-b border-[#27333A]/10 flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
              Switch Demo Perspective
            </span>
            <span className="text-[10px] text-[#39454B]/70 bg-[#F4F2ED] px-2 py-0.5 rounded">
              Shared State
            </span>
          </div>

          <div className="mt-1.5 space-y-1">
            {demoAccounts.map((acc) => {
              const isSelected = activeAccount.id === acc.id && !isPublic;
              return (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() => handleSelectAccount(acc.id, acc.defaultRoute)}
                  className={`w-full text-left px-2.5 py-2 rounded-[8px] transition-colors flex items-center gap-2.5 ${
                    isSelected
                      ? 'bg-[#DFE7E8]/80 text-[#27333A]'
                      : 'hover:bg-[#F4F2ED] text-[#27333A]'
                  }`}
                >
                  <div className="h-8 w-8 rounded-[7px] bg-[#27333A]/8 border border-[#27333A]/10 flex items-center justify-center shrink-0">
                    {getRoleIcon(acc.role)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold truncate">{acc.label}</p>
                    <p className="text-[11px] text-[#39454B]/75 truncate">{acc.sublabel}</p>
                  </div>
                  {isSelected && (
                    <span className="h-2 w-2 rounded-full bg-[#B77D69] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-2 pt-2 border-t border-[#27333A]/10 flex items-center justify-between px-1.5">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                navigate('/');
              }}
              className="text-[11.5px] font-medium text-[#39454B] hover:text-[#27333A] inline-flex items-center gap-1.5 py-1 px-1.5 rounded hover:bg-[#F4F2ED]"
            >
              <Globe className="h-3.5 w-3.5 text-[#617B86]" />
              Public Website
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setShowGuide(true);
              }}
              className="text-[11.5px] font-medium text-[#617B86] hover:text-[#27333A] inline-flex items-center gap-1 py-1 px-1.5 rounded hover:bg-[#F4F2ED]"
            >
              <Compass className="h-3.5 w-3.5" />
              Guide
            </button>
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                setOpen(false);
              }}
              className="text-[11.5px] font-medium text-[#B77D69] hover:text-[#27333A] inline-flex items-center gap-1 py-1 px-1.5 rounded hover:bg-[#F4F2ED]"
              title="Reset all simulated demo data"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
        </div>
      )}

      {/* Discreet persistent pill */}
      <div className="flex items-center gap-1.5 rounded-full border border-[#27333A]/18 bg-[#27333A]/95 text-[#F4F2ED] pl-3 pr-1.5 py-1.5 shadow-[0_12px_28px_-10px_rgba(39,51,58,0.45)] backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#B77D69]" aria-hidden="true" />
        <span className="text-[11px] tracking-[0.08em] uppercase text-[#DFE7E8]/85 font-medium hidden sm:inline">
          Demo Mode
        </span>
        <span className="text-[#F4F2ED]/25 hidden sm:inline">|</span>
        <button
          type="button"
          onClick={() => {
            setShowGuide(false);
            setOpen((v) => !v);
          }}
          className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#F4F2ED] hover:text-[#DFE7E8] px-1.5 py-0.5 rounded-full transition-colors"
          aria-expanded={open}
        >
          <ArrowLeftRight className="h-3 w-3 text-[#8FAAB5]" />
          <span className="max-w-[140px] truncate">{activeAccount.label}</span>
          {open ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
};
