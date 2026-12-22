import React, { useState, lazy, Suspense } from 'react';
import {
  X,
  Download,
  RotateCcw,
  Layers,
  FileText,
  Film,
  Box,
  Compass,
  Image as ImageIcon,
  ShieldCheck,
} from 'lucide-react';
import { ConfidentialFile } from '../../types/marketplace';
const MedicalPrototypeCanvas = lazy(() =>
  import('../three/MedicalPrototypeCanvas').then((m) => ({
    default: m.MedicalPrototypeCanvas,
  }))
);

interface FilePreviewModalProps {
  file: ConfidentialFile;
  inventionTitle: string;
  authorizedLabel?: string;
  onDownload: () => void;
  onClose: () => void;
}

export const FilePreviewModal: React.FC<FilePreviewModalProps> = ({
  file,
  inventionTitle,
  authorizedLabel,
  onDownload,
  onClose,
}) => {
  const [exploded, setExploded] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);

  const getTypeIcon = () => {
    if (file.previewType === 'pdf') return <FileText className="h-4 w-4 text-[#617B86]" />;
    if (file.previewType === 'video') return <Film className="h-4 w-4 text-[#617B86]" />;
    if (file.previewType === 'cad') return <Box className="h-4 w-4 text-[#B77D69]" />;
    if (file.previewType === 'drawing') return <Compass className="h-4 w-4 text-[#617B86]" />;
    return <ImageIcon className="h-4 w-4 text-[#617B86]" />;
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-[#27333A]/60 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="file-preview-title"
    >
      <div className="bg-[#FFFFFF] border border-[#27333A]/15 rounded-[12px] w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden shadow-[0_30px_70px_-20px_rgba(39,51,58,0.48)]">
        {/* Top bar */}
        <div className="px-6 py-4 border-b border-[#27333A]/10 bg-[#F4F2ED]/70 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-9 w-9 rounded-[8px] border border-[#27333A]/12 bg-[#FFFFFF] flex items-center justify-center shrink-0">
              {getTypeIcon()}
            </div>
            <div className="min-w-0">
              <h2
                id="file-preview-title"
                className="text-[15px] font-semibold text-[#27333A] truncate"
              >
                {file.name}
              </h2>
              <p className="text-[12px] text-[#39454B]/75 truncate">
                {inventionTitle} · {file.format} · {file.sizeLabel}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onDownload}
              className="btn-primary px-3.5 py-2 text-[12.5px]"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Simulated download</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-[8px] text-[#39454B]/70 hover:text-[#27333A] hover:bg-[#E6E0D6]/60"
              aria-label="Close file preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Preview Body */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#F4F2ED]/35">
          {file.previewType === 'cad' && (
            <div className="space-y-4">
              <div className="relative h-[380px] sm:h-[430px] rounded-[10px] border border-[#27333A]/15 bg-gradient-to-b from-[#27333A] to-[#39454B] overflow-hidden">
                <Suspense
                  fallback={
                    <div className="h-full w-full flex items-center justify-center text-[#DFE7E8] text-[13px]">
                      Loading interactive 3D CAD viewer...
                    </div>
                  }
                >
                  <MedicalPrototypeCanvas
                    mode="cad-viewer"
                    exploded={exploded}
                    resetSignal={resetSignal}
                  />
                </Suspense>
                <div className="absolute top-3.5 left-3.5 px-3 py-1.5 rounded-md bg-[#27333A]/75 border border-[#F4F2ED]/15 text-[#F4F2ED] text-[11px] tracking-[0.1em] uppercase">
                  Interactive 3D Technical Model · Drag to rotate · Scroll to zoom
                </div>
                <div className="absolute bottom-3.5 right-3.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setExploded((v) => !v)}
                    className="px-3 py-1.5 rounded-[7px] bg-[#F4F2ED]/95 text-[#27333A] text-[12px] font-medium inline-flex items-center gap-1.5 hover:bg-[#FFFFFF]"
                  >
                    <Layers className="h-3.5 w-3.5 text-[#617B86]" />
                    {exploded ? 'Assembled view' : 'Exploded view'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setResetSignal((n) => n + 1)}
                    className="px-3 py-1.5 rounded-[7px] bg-[#27333A]/85 border border-[#F4F2ED]/20 text-[#F4F2ED] text-[12px] font-medium inline-flex items-center gap-1.5 hover:bg-[#27333A]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset view
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Format', value: `${file.format} (Sample Mesh)` },
                  { label: 'Envelope', value: '248 × 172 × 94 mm' },
                  { label: 'Sub-assemblies', value: '14 Precision Parts' },
                  { label: 'Primary Materials', value: 'Ti-6Al-4V / Medical PEEK' },
                ].map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-[8px] border border-[#27333A]/10 bg-[#FFFFFF] px-3.5 py-2.5"
                  >
                    <p className="text-[11px] text-[#617B86] uppercase tracking-wider">{spec.label}</p>
                    <p className="text-[13px] font-semibold text-[#27333A] mt-0.5">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {file.previewType === 'video' && (
            <div className="space-y-4">
              <div className="rounded-[10px] overflow-hidden border border-[#27333A]/15 bg-[#27333A]">
                <video
                  src={file.previewAsset || '/media/prototype-assembly.mp4'}
                  poster="/images/editorial-clinician-prototype.jpg"
                  controls
                  className="w-full max-h-[420px] object-cover"
                />
              </div>
              <div className="rounded-[8px] border border-[#27333A]/10 bg-[#FFFFFF] p-4">
                <p className="text-[12px] font-semibold text-[#27333A]">
                  Prototype Demonstration Notes
                </p>
                <p className="text-[12.5px] text-[#39454B] mt-1 leading-relaxed">
                  {file.description}
                </p>
              </div>
            </div>
          )}

          {file.previewType === 'pdf' && (
            <div className="rounded-[10px] border border-[#27333A]/15 bg-[#FFFFFF] p-6 sm:p-9 max-w-2xl mx-auto shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-[#27333A]/12">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#B77D69] font-semibold">
                    CONFIDENTIAL TECHNICAL BRIEF · NDA PROTECTED
                  </p>
                  <h3 className="font-serif text-[22px] text-[#27333A] mt-1">{inventionTitle}</h3>
                </div>
                <span className="text-[11px] font-mono text-[#617B86] bg-[#DFE7E8]/60 px-2.5 py-1 rounded">
                  Page 1 of 6
                </span>
              </div>

              <div className="mt-5 space-y-4 text-[13px] leading-relaxed text-[#39454B]">
                <p>
                  <strong>Executive Clinical Summary:</strong> {file.description}
                </p>
                <div className="grid sm:grid-cols-3 gap-3 py-2">
                  <div className="p-3 rounded-[8px] bg-[#F4F2ED] border border-[#27333A]/8">
                    <p className="text-[11px] text-[#617B86]">Mean Alignment Time</p>
                    <p className="text-[18px] font-semibold text-[#27333A] mt-0.5">5.4 sec</p>
                  </div>
                  <div className="p-3 rounded-[8px] bg-[#F4F2ED] border border-[#27333A]/8">
                    <p className="text-[11px] text-[#617B86]">Simulated Trials</p>
                    <p className="text-[18px] font-semibold text-[#27333A] mt-0.5">n = 36</p>
                  </div>
                  <div className="p-3 rounded-[8px] bg-[#F4F2ED] border border-[#27333A]/8">
                    <p className="text-[11px] text-[#617B86]">Regulatory Pathway</p>
                    <p className="text-[18px] font-semibold text-[#27333A] mt-0.5">Class I / 510(k)</p>
                  </div>
                </div>
                <p>
                  <strong>Mechanical Architecture:</strong> The indexed elevation rail locks at
                  12-millimeter vertical increments with dual-sided release paddles designed for
                  single-hand adjustment from the head of the bed. All patient-contact surfaces use
                  radiolucent, wipe-clean medical elastomers.
                </p>
                <p>
                  <strong>Evaluation Notes:</strong> Full dimensional CAD files (STEP/STL) and
                  orthographic manufacturing drawings (DWG) remain in Stage 3 of the clinician’s
                  confidential vault and can be requested after initial technical review.
                </p>
              </div>
            </div>
          )}

          {file.previewType === 'drawing' && (
            <div className="rounded-[10px] border border-[#27333A]/15 bg-[#27333A] p-6 text-[#DFE7E8]">
              <div className="flex items-center justify-between pb-3 border-b border-[#F4F2ED]/15 mb-4">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#8FAAB5]">
                  Orthographic CAD Sheet · REV 03 · Units: mm
                </span>
                <span className="text-[11px] font-mono text-[#DFE7E8]/80">TOL ±0.05mm</span>
              </div>
              <svg
                viewBox="0 0 760 320"
                className="w-full h-auto"
                role="img"
                aria-label="Engineering drawing schematic"
              >
                <defs>
                  <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      stroke="#617B86"
                      strokeOpacity="0.18"
                      strokeWidth="0.7"
                    />
                  </pattern>
                </defs>
                <rect width="760" height="320" fill="url(#grid)" />
                {/* Side elevation */}
                <g stroke="#DFE7E8" strokeWidth="1.4" fill="none">
                  <rect x="70" y="190" width="260" height="24" rx="2" />
                  <rect x="115" y="105" width="170" height="85" rx="4" />
                  <path d="M 105 105 C 130 62, 270 62, 295 105" stroke="#B77D69" strokeWidth="1.8" />
                  <line x1="150" y1="78" x2="150" y2="214" strokeDasharray="4 4" stroke="#8FAAB5" />
                  <line x1="250" y1="78" x2="250" y2="214" strokeDasharray="4 4" stroke="#8FAAB5" />
                  {/* Dimension lines */}
                  <line x1="70" y1="242" x2="330" y2="242" stroke="#8FAAB5" strokeWidth="0.9" />
                  <text x="172" y="258" fill="#DFE7E8" fontSize="11" fontFamily="monospace">
                    248.00 ±0.05
                  </text>
                </g>
                {/* Plan projection */}
                <g stroke="#DFE7E8" strokeWidth="1.4" fill="none" transform="translate(430, 58)">
                  <circle cx="130" cy="105" r="88" stroke="#617B86" strokeDasharray="5 4" />
                  <circle cx="130" cy="105" r="62" />
                  <circle cx="130" cy="105" r="32" stroke="#B77D69" />
                  <line x1="25" y1="105" x2="235" y2="105" stroke="#8FAAB5" strokeDasharray="3 3" />
                  <line x1="130" y1="8" x2="130" y2="205" stroke="#8FAAB5" strokeDasharray="3 3" />
                  <text x="72" y="222" fill="#DFE7E8" fontSize="11" fontFamily="monospace">
                    Ø 124.00 LOCK COLLAR
                  </text>
                </g>
              </svg>
            </div>
          )}

          {file.previewType === 'image' && (
            <div className="rounded-[10px] overflow-hidden border border-[#27333A]/15 bg-[#FFFFFF]">
              <img
                src={file.previewAsset || '/images/editorial-engineering-bench.jpg'}
                alt={file.name}
                className="w-full max-h-[440px] object-cover"
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-[#27333A]/10 bg-[#FFFFFF] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#39454B]/80">
          <div className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#617B86]" />
            <span>
              {authorizedLabel ||
                'Production delivery uses private object storage with short-lived signed URLs & server-side authorization.'}
            </span>
          </div>
          <span className="text-[11px] uppercase tracking-wider text-[#617B86]">
            Access Logged
          </span>
        </div>
      </div>
    </div>
  );
};
