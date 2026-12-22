import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock,
  Unlock,
  FileText,
  Film,
  Box,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  RotateCcw,
  Clock,
} from 'lucide-react';

interface DemoFile {
  id: string;
  name: string;
  size: string;
  type: 'pdf' | 'video' | 'cad';
}

const VAULT_FILES: DemoFile[] = [
  { id: 'f1', name: 'Airway_Device_Overview.pdf', size: '4.8 MB', type: 'pdf' },
  { id: 'f2', name: 'Prototype_Assembly.mp4', size: '186 MB', type: 'video' },
  { id: 'f3', name: 'Device_Model.step', size: '148 MB', type: 'cad' },
];

const STEPS = [
  {
    step: 1,
    title: 'Company requests introduction',
    desc: 'MedAxis Technologies reviews the anonymous listing and submits a formal introduction request.',
  },
  {
    step: 2,
    title: 'Clinician accepts request',
    desc: 'The clinician reviews MedAxis’s profile and approves the introduction. All files stay locked.',
  },
  {
    step: 3,
    title: 'Mutual NDA completed',
    desc: 'Both parties execute an invention-specific NDA covering Adaptive Airway Positioning Device.',
  },
  {
    step: 4,
    title: 'Clinician selects specific files',
    desc: 'The clinician chooses to share the Overview PDF and Prototype Video first—holding CAD models back.',
  },
  {
    step: 5,
    title: 'Clinician grants company-specific access',
    desc: 'Permissions are confirmed strictly for MedAxis Technologies. Other companies remain locked out.',
  },
  {
    step: 6,
    title: 'Authorized file list updates',
    desc: 'MedAxis sees only the two released files. Every view and release is recorded in the audit log.',
  },
];

export const ConfidentialityShowcase: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [selectedIds, setSelectedIds] = useState<string[]>(['f1', 'f2']);

  const ndaSigned = activeStep >= 3;
  const filesGranted = activeStep >= 5;

  const toggleFileSelection = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const logEntries = [
    ...(activeStep >= 6
      ? [
          {
            file: selectedIds.includes('f1') ? 'Airway_Device_Overview.pdf' : 'Prototype_Assembly.mp4',
            company: 'MedAxis Technologies',
            activity: 'File viewed',
            time: 'Jan 14, 2027 · 10:18 AM',
          },
        ]
      : []),
    ...(activeStep >= 5
      ? selectedIds.map((id) => ({
          file: VAULT_FILES.find((f) => f.id === id)?.name ?? '',
          company: 'MedAxis Technologies',
          activity: 'File access granted (Stage 1)',
          time: 'Jan 14, 2027 · 10:04 AM',
        }))
      : []),
    ...(activeStep >= 3
      ? [
          {
            file: 'Invention-Specific Mutual NDA',
            company: 'MedAxis Technologies',
            activity: 'NDA completed by both parties',
            time: 'Jan 14, 2027 · 09:42 AM',
          },
        ]
      : []),
    {
      file: 'Anonymous Dossier',
      company: 'MedAxis Technologies',
      activity: activeStep >= 2 ? 'Introduction accepted by clinician' : 'Introduction requested',
      time: 'Jan 13, 2027 · 04:15 PM',
    },
  ];

  const getFileIcon = (type: DemoFile['type']) => {
    if (type === 'pdf') return <FileText className="h-4 w-4 text-[#617B86]" />;
    if (type === 'video') return <Film className="h-4 w-4 text-[#617B86]" />;
    return <Box className="h-4 w-4 text-[#B77D69]" />;
  };

  return (
    <section className="py-24 sm:py-28 bg-[#DFE7E8]/55 border-y border-[#27333A]/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#617B86] font-semibold">
              STAGED CONFIDENTIAL DISCLOSURE
            </p>
            <h2 className="mt-3 font-serif text-[34px] sm:text-[46px] leading-[1.08] text-[#27333A]">
              Your invention. Your information. Your decision.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] text-[#39454B] leading-relaxed">
              Confidential materials remain private until the right conditions are met. Clinicians
              control what they share, when they share it, and which company receives access.
            </p>
          </div>
        </div>

        {/* Step controller strip */}
        <div className="bg-[#FFFFFF] rounded-[12px] border border-[#27333A]/12 p-4 sm:p-6 shadow-[0_18px_40px_-24px_rgba(39,51,58,0.16)]">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#27333A]/10">
            <div>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#B77D69] font-semibold">
                Interactive Demonstration · Adaptive Airway Positioning Device
              </span>
              <p className="text-[14px] font-semibold text-[#27333A] mt-0.5">
                Step {activeStep} of 6 — {STEPS[activeStep - 1].title}
              </p>
              <p className="text-[12.5px] text-[#39454B]/80 mt-0.5">
                {STEPS[activeStep - 1].desc}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveStep(1)}
                className="btn-secondary px-3 py-2 text-[12px]"
                title="Restart sequence"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
              <button
                type="button"
                onClick={() => setActiveStep((s) => (s < 6 ? s + 1 : 1))}
                className="btn-primary px-4 py-2 text-[12.5px]"
              >
                {activeStep < 6 ? `Next: ${STEPS[activeStep].title}` : 'Replay sequence'}
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* 6 clickable step pills */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 py-4">
            {STEPS.map((s) => {
              const isCurrent = activeStep === s.step;
              const isPast = activeStep > s.step;
              return (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setActiveStep(s.step)}
                  className={`text-left px-3 py-2 rounded-[8px] border text-[11.5px] transition-all ${
                    isCurrent
                      ? 'border-[#27333A] bg-[#27333A] text-[#F4F2ED]'
                      : isPast
                        ? 'border-[#617B86]/35 bg-[#DFE7E8]/60 text-[#27333A]'
                        : 'border-[#27333A]/10 bg-[#F4F2ED]/60 text-[#39454B]/75 hover:border-[#27333A]/25'
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-75">0{s.step}</span>
                  <p className="font-medium leading-tight mt-0.5 line-clamp-2">{s.title}</p>
                </button>
              );
            })}
          </div>

          {/* Three visual columns: Vault | NDA | Company Access */}
          <div className="grid lg:grid-cols-12 gap-5 mt-3">
            {/* LEFT: Clinician's Invention Vault */}
            <div className="lg:col-span-5 rounded-[10px] border border-[#27333A]/12 bg-[#F4F2ED]/65 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                      Clinician&apos;s Invention Vault
                    </p>
                    <p className="text-[14px] font-semibold text-[#27333A]">
                      Adaptive Airway Positioning Device
                    </p>
                  </div>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#27333A]/10 text-[#39454B]">
                    3 Files
                  </span>
                </div>

                <div className="space-y-2.5">
                  {VAULT_FILES.map((file) => {
                    const isChecked = selectedIds.includes(file.id);
                    const isReleased = filesGranted && isChecked;
                    return (
                      <div
                        key={file.id}
                        onClick={() => activeStep >= 4 && toggleFileSelection(file.id)}
                        className={`rounded-[8px] border px-3.5 py-3 bg-[#FFFFFF] flex items-center justify-between gap-3 transition-all ${
                          activeStep >= 4 ? 'cursor-pointer hover:border-[#617B86]' : ''
                        } ${
                          isReleased
                            ? 'border-[#617B86]/50'
                            : isChecked && activeStep === 4
                              ? 'border-[#B77D69]'
                              : 'border-[#27333A]/10'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {activeStep >= 4 ? (
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {}}
                              className="h-4 w-4 accent-[#27333A] rounded"
                              aria-label={`Select ${file.name}`}
                            />
                          ) : (
                            getFileIcon(file.type)
                          )}
                          <div className="min-w-0">
                            <p className="text-[12.5px] font-medium text-[#27333A] truncate">
                              {file.name}
                            </p>
                            <p className="text-[11px] text-[#39454B]/70">{file.size}</p>
                          </div>
                        </div>
                        <span
                          className={`text-[10.5px] font-medium px-2 py-0.5 rounded inline-flex items-center gap-1 shrink-0 ${
                            isReleased
                              ? 'bg-[#DFE7E8] text-[#27333A]'
                              : 'bg-[#E6E0D6]/80 text-[#39454B]'
                          }`}
                        >
                          {isReleased ? (
                            <>
                              <Unlock className="h-3 w-3 text-[#617B86]" />
                              Released
                            </>
                          ) : (
                            <>
                              <Lock className="h-3 w-3 text-[#39454B]/70" />
                              Private
                            </>
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {activeStep === 4 && (
                <p className="mt-3 text-[11.5px] text-[#845242] bg-[#B77D69]/10 border border-[#B77D69]/25 rounded-[7px] px-3 py-2">
                  Toggle checkboxes above to customize which files are released in Step 5.
                </p>
              )}
            </div>

            {/* CENTER: Mutual NDA Bridge */}
            <div className="lg:col-span-2 flex flex-col items-center justify-center">
              <motion.div
                layout
                className={`w-full rounded-[10px] border p-4 text-center transition-colors ${
                  ndaSigned
                    ? 'border-[#617B86]/50 bg-[#DFE7E8]/60'
                    : 'border-[#27333A]/15 bg-[#F4F2ED]/80'
                }`}
              >
                <div
                  className={`mx-auto h-10 w-10 rounded-full flex items-center justify-center border ${
                    ndaSigned
                      ? 'bg-[#27333A] text-[#F4F2ED] border-[#27333A]'
                      : 'bg-[#FFFFFF] text-[#617B86] border-[#27333A]/15'
                  }`}
                >
                  {ndaSigned ? (
                    <ShieldCheck className="h-5 w-5" />
                  ) : (
                    <Lock className="h-4 w-4" />
                  )}
                </div>
                <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                  Invention NDA
                </p>
                <p className="mt-1 text-[13px] font-semibold text-[#27333A]">
                  {ndaSigned
                    ? 'Fully Signed'
                    : activeStep === 2
                      ? 'Awaiting Signatures'
                      : 'Not Initiated'}
                </p>
                <div className="mt-3 space-y-1 text-[11px] text-[#39454B]/80">
                  <div className="flex items-center justify-center gap-1.5">
                    {ndaSigned ? (
                      <CheckCircle2 className="h-3 w-3 text-[#617B86]" />
                    ) : (
                      <Clock className="h-3 w-3 text-[#B77D69]" />
                    )}
                    <span>Clinician</span>
                  </div>
                  <div className="flex items-center justify-center gap-1.5">
                    {ndaSigned ? (
                      <CheckCircle2 className="h-3 w-3 text-[#617B86]" />
                    ) : (
                      <Clock className="h-3 w-3 text-[#B77D69]" />
                    )}
                    <span>MedAxis</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* RIGHT: Company Access Panel */}
            <div className="lg:col-span-5 rounded-[10px] border border-[#27333A]/12 bg-[#27333A] text-[#F4F2ED] p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.14em] text-[#8FAAB5] font-semibold">
                      Company Access Panel
                    </p>
                    <p className="text-[14px] font-semibold text-[#F4F2ED]">
                      MedAxis Technologies
                    </p>
                  </div>
                  <span
                    className={`text-[11px] px-2.5 py-0.5 rounded font-medium ${
                      filesGranted
                        ? 'bg-[#617B86]/35 text-[#DFE7E8]'
                        : 'bg-[#F4F2ED]/10 text-[#DFE7E8]/75'
                    }`}
                  >
                    {filesGranted ? `${selectedIds.length} Authorized` : '0 Authorized'}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <AnimatePresence mode="popLayout">
                    {VAULT_FILES.map((file) => {
                      const unlocked = filesGranted && selectedIds.includes(file.id);
                      return (
                        <motion.div
                          key={file.id}
                          layout
                          className={`rounded-[8px] border px-3.5 py-3 flex items-center justify-between gap-3 transition-colors ${
                            unlocked
                              ? 'border-[#8FAAB5]/45 bg-[#39454B]/90'
                              : 'border-[#F4F2ED]/10 bg-[#F4F2ED]/[0.04]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p
                              className={`text-[12.5px] font-medium truncate ${
                                unlocked ? 'text-[#FFFFFF]' : 'text-[#DFE7E8]/55'
                              }`}
                            >
                              {file.name}
                            </p>
                            <p className="text-[11px] text-[#DFE7E8]/50">
                              {unlocked
                                ? 'Authorized under signed NDA'
                                : 'Locked — not released to MedAxis'}
                            </p>
                          </div>
                          {unlocked ? (
                            <span className="inline-flex items-center gap-1 text-[11px] text-[#DFE7E8] bg-[#617B86]/40 px-2 py-0.5 rounded shrink-0">
                              <Unlock className="h-3 w-3" />
                              Open
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] text-[#DFE7E8]/50 px-2 py-0.5 shrink-0">
                              <Lock className="h-3 w-3" />
                              Locked
                            </span>
                          )}
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#F4F2ED]/10 flex items-center justify-between text-[11px] text-[#DFE7E8]/65">
                <span>Other companies (e.g. NovaMed Devices)</span>
                <span className="inline-flex items-center gap-1 text-[#B77D69]">
                  <Lock className="h-3 w-3" />0 files accessible
                </span>
              </div>
            </div>
          </div>

          {/* Separate Access Log Preview */}
          <div className="mt-6 rounded-[10px] border border-[#27333A]/10 bg-[#F4F2ED]/45 overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#27333A]/10 flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                Live Access Log Preview
              </span>
              <span className="text-[11px] text-[#39454B]/70">
                Chronological permission &amp; viewing trail
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[12.5px]">
                <thead>
                  <tr className="border-b border-[#27333A]/8 text-[11px] uppercase tracking-wider text-[#617B86]">
                    <th className="py-2.5 px-4 font-medium">File / Event</th>
                    <th className="py-2.5 px-4 font-medium">Authorized Company</th>
                    <th className="py-2.5 px-4 font-medium">Activity Type</th>
                    <th className="py-2.5 px-4 font-medium text-right">Date &amp; Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#27333A]/8">
                  {logEntries.map((entry, idx) => (
                    <tr key={`${entry.file}-${idx}`} className="bg-[#FFFFFF]/65">
                      <td className="py-2.5 px-4 font-medium text-[#27333A]">{entry.file}</td>
                      <td className="py-2.5 px-4 text-[#39454B]">{entry.company}</td>
                      <td className="py-2.5 px-4 text-[#617B86] font-medium">{entry.activity}</td>
                      <td className="py-2.5 px-4 text-right text-[#39454B]/75 whitespace-nowrap">
                        {entry.time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
