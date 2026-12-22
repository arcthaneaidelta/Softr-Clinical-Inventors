import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus,
  ArrowLeft,
  ArrowRight,
  Upload,
  FileText,
  Film,
  Box,
  Compass,
  Image as ImageIcon,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Trash2,
  EyeOff,
  Lock,
} from 'lucide-react';
import { ClinicianShell } from './ClinicianDashboardPage';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useMarketplace } from '../../context/MarketplaceContext';
import { MEDICAL_CATEGORIES, MEDICAL_SPECIALTIES } from '../../data/mockData';
import {
  ConfidentialFile,
  DevelopmentStage,
  FileCategory,
  FileFormat,
} from '../../types/marketplace';
import { formatDate, formatFileSize } from '../../utils/formatters';

export const ClinicianInventionsPage: React.FC = () => {
  const { currentClinician, inventions, introRequests, files } = useMarketplace();
  const myInventions = inventions.filter((i) => i.clinicianId === currentClinician.id);

  return (
    <ClinicianShell title="My Inventions">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
        <div>
          <h1 className="font-sans text-[24px] font-semibold text-[#27333A]">My inventions</h1>
          <p className="text-[13.5px] text-[#39454B]/80 mt-0.5">
            Manage anonymous public listings, private vault materials, and incoming company interest.
          </p>
        </div>
        <Link to="/clinician/inventions/new" className="btn-primary px-4 py-2.5 text-[13px]">
          <Plus className="h-4 w-4" />
          Add an invention
        </Link>
      </div>

      <div className="space-y-4">
        {myInventions.map((inv) => {
          const reqs = introRequests.filter((r) => r.inventionId === inv.id);
          const invFiles = files.filter((f) => f.inventionId === inv.id);
          return (
            <div
              key={inv.id}
              className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <StatusBadge status={inv.status} />
                  <span className="text-[12px] text-[#617B86]">{inv.category}</span>
                  <span className="text-[12px] text-[#39454B]/60">
                    · {inv.developmentStage} · Submitted {formatDate(inv.submittedAt)}
                  </span>
                </div>
                <h2 className="mt-2 font-sans text-[19px] font-semibold text-[#27333A]">
                  {inv.title}
                </h2>
                <p className="mt-1 text-[13.5px] text-[#39454B]/85 max-w-3xl">
                  {inv.shortDescription}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <div className="px-3.5 py-2 rounded-[8px] bg-[#F4F2ED] text-[12px] text-[#39454B]">
                  <strong>{reqs.length}</strong> requests · <strong>{invFiles.length}</strong> files
                </div>
                <Link
                  to={`/clinician/inventions/${inv.id}`}
                  className="btn-primary px-4 py-2.5 text-[13px]"
                >
                  Manage invention
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </ClinicianShell>
  );
};

interface QueuedUpload {
  id: string;
  name: string;
  format: FileFormat;
  category: FileCategory;
  sizeLabel: string;
  sizeBytes: number;
  progress: number;
  status: 'uploading' | 'complete' | 'error';
  previewType: ConfidentialFile['previewType'];
}

const SAMPLE_MOCK_FILES: Omit<QueuedUpload, 'id' | 'progress' | 'status'>[] = [
  {
    name: 'Clinical_Rationale_Overview.pdf',
    format: 'PDF',
    category: 'Technical Document',
    sizeLabel: '5.4 MB',
    sizeBytes: 5662310,
    previewType: 'pdf',
  },
  {
    name: 'Bench_Prototype_Demo.mp4',
    format: 'MP4',
    category: 'Prototype Video',
    sizeLabel: '162 MB',
    sizeBytes: 169869312,
    previewType: 'video',
  },
  {
    name: 'Assembly_Tolerances_v02.dwg',
    format: 'DWG',
    category: 'Engineering Drawing',
    sizeLabel: '18.5 MB',
    sizeBytes: 19398656,
    previewType: 'drawing',
  },
  {
    name: 'Full_Device_Assembly.step',
    format: 'STEP',
    category: 'CAD Model',
    sizeLabel: '134 MB',
    sizeBytes: 140509184,
    previewType: 'cad',
  },
];

function inferFormat(filename: string): {
  format: FileFormat;
  category: FileCategory;
  previewType: ConfidentialFile['previewType'];
} {
  const ext = filename.split('.').pop()?.toUpperCase() ?? 'PDF';
  if (ext === 'MP4') return { format: 'MP4', category: 'Prototype Video', previewType: 'video' };
  if (ext === 'STEP') return { format: 'STEP', category: 'CAD Model', previewType: 'cad' };
  if (ext === 'STL') return { format: 'STL', category: 'CAD Model', previewType: 'cad' };
  if (ext === 'SLDPRT') return { format: 'SLDPRT', category: 'CAD Model', previewType: 'cad' };
  if (ext === 'DWG') return { format: 'DWG', category: 'Engineering Drawing', previewType: 'drawing' };
  if (ext === 'PNG') return { format: 'PNG', category: 'Clinical Photo', previewType: 'image' };
  if (ext === 'JPG' || ext === 'JPEG')
    return { format: 'JPG', category: 'Clinical Photo', previewType: 'image' };
  if (ext === 'DOCX') return { format: 'DOCX', category: 'Technical Document', previewType: 'pdf' };
  return { format: 'PDF', category: 'Technical Document', previewType: 'pdf' };
}

export const ClinicianNewInventionPage: React.FC = () => {
  const { currentClinician, createInvention } = useMarketplace();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    title: '',
    category: MEDICAL_CATEGORIES[0],
    specialty: MEDICAL_SPECIALTIES[0],
    shortDescription: '',
    clinicalProblem: '',
    howItWorks: '',
    intendedUse: '',
    potentialBenefits: '',
    developmentStage: 'Early Bench Prototype' as DevelopmentStage,
    existingPrototypes: '',
    publicDescription: '',
    keywords: 'Clinical innovation, Medical device',
    coverImage: '/images/editorial-engineering-bench.jpg',
  });

  const [uploads, setUploads] = useState<QueuedUpload[]>([]);

  const simulateProgress = (id: string, shouldFailOnce = false) => {
    let pct = 12;
    const interval = window.setInterval(() => {
      pct += 22;
      if (shouldFailOnce && pct >= 56) {
        window.clearInterval(interval);
        setUploads((prev) =>
          prev.map((u) => (u.id === id ? { ...u, progress: 56, status: 'error' } : u))
        );
        return;
      }
      if (pct >= 100) {
        window.clearInterval(interval);
        setUploads((prev) =>
          prev.map((u) => (u.id === id ? { ...u, progress: 100, status: 'complete' } : u))
        );
      } else {
        setUploads((prev) => prev.map((u) => (u.id === id ? { ...u, progress: pct } : u)));
      }
    }, 180);
  };

  const addMockUpload = (sample: Omit<QueuedUpload, 'id' | 'progress' | 'status'>, failOnce = false) => {
    const id = `up-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    setUploads((prev) => [...prev, { ...sample, id, progress: 10, status: 'uploading' }]);
    simulateProgress(id, failOnce);
  };

  const handleLocalFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    selected.forEach((f) => {
      const meta = inferFormat(f.name);
      addMockUpload({
        name: f.name,
        format: meta.format,
        category: meta.category,
        sizeLabel: formatFileSize(f.size || 2400000),
        sizeBytes: f.size || 2400000,
        previewType: meta.previewType,
      });
    });
    e.target.value = '';
  };

  const retryUpload = (id: string) => {
    setUploads((prev) =>
      prev.map((u) => (u.id === id ? { ...u, progress: 20, status: 'uploading' } : u))
    );
    simulateProgress(id, false);
  };

  const handleNext = () => {
    setError('');
    if (step === 1 && (!form.title.trim() || !form.shortDescription.trim())) {
      setError('Please enter an invention title and short description.');
      return;
    }
    if (step === 2 && !form.howItWorks.trim()) {
      setError('Please describe how the invention works at a high level.');
      return;
    }
    setStep((s) => Math.min(5, s + 1));
  };

  const handleSubmit = (asDraft = false) => {
    const completedFiles = uploads
      .filter((u) => u.status === 'complete')
      .map((u) => ({
        name: u.name,
        format: u.format,
        category: u.category,
        sizeLabel: u.sizeLabel,
        sizeBytes: u.sizeBytes,
        description: `Confidential ${u.category.toLowerCase()} uploaded during submission.`,
        previewType: u.previewType,
        previewAsset: u.previewType === 'video' ? '/media/prototype-assembly.mp4' : undefined,
      }));

    const created = createInvention(
      {
        clinicianId: currentClinician.id,
        title: form.title.trim(),
        category: form.category,
        specialty: form.specialty,
        shortDescription: form.shortDescription.trim(),
        publicDescription: form.publicDescription.trim() || form.shortDescription.trim(),
        clinicalProblem: form.clinicalProblem.trim() || 'Identified clinical workflow gap.',
        howItWorks: form.howItWorks.trim(),
        intendedUse: form.intendedUse.trim() || 'Acute care & procedural settings.',
        potentialBenefits: form.potentialBenefits
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean),
        industryRelevance: 'Suited for medical device manufacturers and strategic R&D partners.',
        developmentStage: form.developmentStage,
        existingPrototypes: form.existingPrototypes.trim() || 'Initial bench concept.',
        keywords: form.keywords
          .split(',')
          .map((k) => k.trim())
          .filter(Boolean),
        coverImage: form.coverImage,
        status: asDraft ? 'Draft' : 'Pending review',
      },
      completedFiles
    );

    navigate(`/clinician/inventions/${created.id}`);
  };

  const steps = [
    'Basic info',
    'Innovation details',
    'Public listing',
    'Confidential vault',
    'Review & submit',
  ];

  return (
    <ClinicianShell title="Submit New Invention">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#617B86] font-semibold">
              INVENTION SUBMISSION · STEP {step} OF 5
            </p>
            <h1 className="font-sans text-[24px] font-semibold text-[#27333A] mt-1">
              Add a new medical invention
            </h1>
          </div>
          <Link to="/clinician/inventions" className="text-[13px] text-[#617B86] hover:text-[#27333A]">
            Cancel
          </Link>
        </div>

        {/* Stepper */}
        <div className="grid grid-cols-5 gap-2 mb-6">
          {steps.map((label, idx) => (
            <div key={label}>
              <div
                className={`h-1.5 rounded-full ${
                  idx + 1 <= step ? 'bg-[#617B86]' : 'bg-[#E6E0D6]'
                }`}
              />
              <p
                className={`mt-1.5 text-[11px] hidden sm:block ${
                  idx + 1 === step ? 'font-semibold text-[#27333A]' : 'text-[#39454B]/60'
                }`}
              >
                {idx + 1}. {label}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-6 sm:p-8">
          {error && (
            <div className="mb-5 rounded-[8px] border border-[#B77D69]/35 bg-[#B77D69]/10 px-4 py-3 text-[13px] text-[#845242]">
              {error}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div className="rounded-[8px] bg-[#DFE7E8]/45 border border-[#617B86]/25 px-4 py-3 flex items-start gap-2.5 text-[12.5px] text-[#27333A]">
                <EyeOff className="h-4 w-4 text-[#617B86] mt-0.5 shrink-0" />
                <span>
                  <strong>Anonymous Public Summary:</strong> Avoid entering your name, hospital, or
                  confidential trade-secret dimensions in Steps 1–3. Confidential files are added
                  separately in Step 4.
                </span>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Invention title *
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Ergonomic Endotracheal Tube Securement Clip"
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] bg-[#FFFFFF]"
                  >
                    {MEDICAL_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                    Clinical specialty
                  </label>
                  <select
                    value={form.specialty}
                    onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                    className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] bg-[#FFFFFF]"
                  >
                    {MEDICAL_SPECIALTIES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Short description (shown on anonymous marketplace card) *
                </label>
                <textarea
                  rows={2}
                  value={form.shortDescription}
                  onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                  placeholder="One or two clear sentences describing the device concept without exposing proprietary mechanisms."
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Clinical problem addressed
                </label>
                <textarea
                  rows={3}
                  value={form.clinicalProblem}
                  onChange={(e) => setForm({ ...form, clinicalProblem: e.target.value })}
                  placeholder="Describe the unmet bedside or procedural challenge you encounter in clinical practice."
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  How it works (non-confidential overview) *
                </label>
                <textarea
                  rows={3}
                  value={form.howItWorks}
                  onChange={(e) => setForm({ ...form, howItWorks: e.target.value })}
                  placeholder="Explain the core functional approach at a level suitable for pre-NDA evaluation."
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px]"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                    Development stage
                  </label>
                  <select
                    value={form.developmentStage}
                    onChange={(e) =>
                      setForm({ ...form, developmentStage: e.target.value as DevelopmentStage })
                    }
                    className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] bg-[#FFFFFF]"
                  >
                    {[
                      'Concept & Clinical Need',
                      'CAD & Engineering Drawings',
                      'Early Bench Prototype',
                      'Working prototype',
                      'Pre-clinical Evaluation',
                    ].map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                    Intended clinical use
                  </label>
                  <input
                    type="text"
                    value={form.intendedUse}
                    onChange={(e) => setForm({ ...form, intendedUse: e.target.value })}
                    placeholder="e.g. Operating rooms, ICU, emergency departments"
                    className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Potential benefits (one per line)
                </label>
                <textarea
                  rows={3}
                  value={form.potentialBenefits}
                  onChange={(e) => setForm({ ...form, potentialBenefits: e.target.value })}
                  placeholder="Reduces setup time&#10;Compatible with standard hospital hardware"
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Existing prototypes
                </label>
                <input
                  type="text"
                  value={form.existingPrototypes}
                  onChange={(e) => setForm({ ...form, existingPrototypes: e.target.value })}
                  placeholder="e.g. 3D-printed functional unit tested on simulation mannequin"
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px]"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Public-facing dossier narrative
                </label>
                <textarea
                  rows={4}
                  value={form.publicDescription}
                  onChange={(e) => setForm({ ...form, publicDescription: e.target.value })}
                  placeholder="Provide a polished anonymous overview that helps device companies evaluate strategic fit."
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Relevant keywords (comma-separated)
                </label>
                <input
                  type="text"
                  value={form.keywords}
                  onChange={(e) => setForm({ ...form, keywords: e.target.value })}
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-2">
                  Optional non-confidential cover visual
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    '/images/editorial-engineering-bench.jpg',
                    '/images/editorial-clinician-prototype.jpg',
                    '/images/editorial-company-panel.jpg',
                  ].map((img) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setForm({ ...form, coverImage: img })}
                      className={`rounded-[8px] overflow-hidden border-2 transition-all ${
                        form.coverImage === img ? 'border-[#27333A]' : 'border-transparent opacity-70'
                      }`}
                    >
                      <img src={img} alt="Cover option" className="h-24 w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div className="rounded-[10px] border border-[#27333A]/15 bg-[#27333A] text-[#F4F2ED] p-4 flex items-start gap-3">
                <Lock className="h-4 w-4 text-[#8FAAB5] mt-0.5 shrink-0" />
                <p className="text-[12.5px] leading-relaxed text-[#DFE7E8]">
                  <strong>Confidential Vault Zone:</strong> Files attached here are never displayed
                  on the marketplace. They remain locked until you accept an introduction, complete
                  a mutual NDA, and explicitly grant access to an individual company.
                </p>
              </div>

              {/* Dropzone & sample large-file simulator */}
              <div className="rounded-[10px] border border-dashed border-[#27333A]/25 bg-[#F4F2ED]/60 p-6 text-center">
                <Upload className="h-6 w-6 text-[#617B86] mx-auto" />
                <p className="mt-2 text-[14px] font-semibold text-[#27333A]">
                  Select local files or add realistic demo engineering assets
                </p>
                <p className="mt-1 text-[12px] text-[#39454B]/75">
                  Supported formats: PDF, DOCX, JPG, PNG, MP4, STEP, STL, SLDPRT, DWG (simulated
                  large-file handling)
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                  <label className="btn-primary px-4 py-2 text-[12.5px] cursor-pointer">
                    Select local files
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.docx,.jpg,.jpeg,.png,.mp4,.step,.stl,.sldprt,.dwg"
                      onChange={handleLocalFileInput}
                      className="hidden"
                    />
                  </label>
                  {SAMPLE_MOCK_FILES.map((s, idx) => (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => addMockUpload(s, idx === 3 && uploads.length === 0)}
                      className="btn-secondary px-3 py-2 text-[12px]"
                    >
                      + {s.format} ({s.sizeLabel})
                    </button>
                  ))}
                </div>
              </div>

              {/* Upload Queue */}
              {uploads.length > 0 && (
                <div className="space-y-2.5">
                  {uploads.map((u) => (
                    <div
                      key={u.id}
                      className="rounded-[8px] border border-[#27333A]/12 bg-[#FFFFFF] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          {u.previewType === 'video' ? (
                            <Film className="h-4 w-4 text-[#617B86] shrink-0" />
                          ) : u.previewType === 'cad' ? (
                            <Box className="h-4 w-4 text-[#B77D69] shrink-0" />
                          ) : u.previewType === 'drawing' ? (
                            <Compass className="h-4 w-4 text-[#617B86] shrink-0" />
                          ) : u.previewType === 'image' ? (
                            <ImageIcon className="h-4 w-4 text-[#617B86] shrink-0" />
                          ) : (
                            <FileText className="h-4 w-4 text-[#617B86] shrink-0" />
                          )}
                          <div className="min-w-0">
                            <p className="text-[13px] font-medium text-[#27333A] truncate">
                              {u.name}
                            </p>
                            <p className="text-[11px] text-[#39454B]/70">
                              {u.format} · {u.sizeLabel} · {u.category}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {u.status === 'complete' && (
                            <span className="inline-flex items-center gap-1 text-[11.5px] text-[#617B86] font-medium">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Vault ready
                            </span>
                          )}
                          {u.status === 'error' && (
                            <button
                              type="button"
                              onClick={() => retryUpload(u.id)}
                              className="inline-flex items-center gap-1 text-[11.5px] text-[#B77D69] font-medium hover:underline"
                            >
                              <AlertTriangle className="h-3.5 w-3.5" />
                              Failed · Retry
                              <RefreshCw className="h-3 w-3" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setUploads((prev) => prev.filter((x) => x.id !== u.id))}
                            className="p-1 text-[#39454B]/55 hover:text-[#27333A]"
                            aria-label={`Remove ${u.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      {u.status !== 'complete' && (
                        <div className="mt-2.5 h-1.5 rounded-full bg-[#E6E0D6] overflow-hidden">
                          <div
                            className={`h-full transition-all duration-200 ${
                              u.status === 'error' ? 'bg-[#B77D69]' : 'bg-[#617B86]'
                            }`}
                            style={{ width: `${u.progress}%` }}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#617B86] font-semibold">
                  ANONYMOUS LISTING PREVIEW (COMPANY VIEW)
                </p>
                <div className="mt-3 rounded-[10px] border border-[#27333A]/15 bg-[#F4F2ED]/60 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[12px] font-medium text-[#617B86]">
                      {form.category} · {form.specialty}
                    </span>
                    <StatusBadge status={form.developmentStage} />
                  </div>
                  <h2 className="mt-2 font-serif text-[26px] text-[#27333A]">{form.title}</h2>
                  <p className="mt-2 text-[14px] text-[#39454B] leading-relaxed">
                    {form.publicDescription || form.shortDescription}
                  </p>
                  <div className="mt-4 pt-4 border-t border-[#27333A]/10 flex flex-wrap items-center justify-between text-[12px] text-[#39454B]/80">
                    <span>Inventor: Verified clinician inventor · Identity: Confidential</span>
                    <span>
                      {uploads.filter((u) => u.status === 'complete').length} locked confidential
                      file(s)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Nav Buttons */}
          <div className="mt-8 pt-6 border-t border-[#27333A]/10 flex flex-wrap items-center justify-between gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="btn-secondary px-4 py-2.5 text-[13px]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-2.5">
              {step === 5 && (
                <button
                  type="button"
                  onClick={() => handleSubmit(true)}
                  className="btn-secondary px-4 py-2.5 text-[13px]"
                >
                  Save as draft
                </button>
              )}
              {step < 5 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-primary px-5 py-2.5 text-[13.5px]"
                >
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSubmit(false)}
                  className="btn-primary px-6 py-2.5 text-[13.5px]"
                >
                  Submit for admin review
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </ClinicianShell>
  );
};
