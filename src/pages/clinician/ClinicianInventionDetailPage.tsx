import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Lock,
  FileSignature,
  Check,
  PauseCircle,
  PlayCircle,
  Eye,
} from 'lucide-react';
import { ClinicianShell } from './ClinicianDashboardPage';
import { StatusBadge } from '../../components/common/StatusBadge';
import { NdaSigningModal } from '../../components/modals/NdaSigningModal';
import { FilePreviewModal } from '../../components/modals/FilePreviewModal';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ConfidentialFile, NdaAgreement } from '../../types/marketplace';
import { formatDate, formatDateTime } from '../../utils/formatters';

type TabKey = 'overview' | 'listing' | 'files' | 'requests' | 'ndas' | 'activity';

export const ClinicianInventionDetailPage: React.FC = () => {
  const { id } = useParams();
  const {
    inventions,
    files,
    introRequests,
    ndas,
    companies,
    fileReleases,
    activityLogs,
    updateInvention,
    respondToIntroRequest,
    pushToast,
  } = useMarketplace();

  const invention = inventions.find((i) => i.id === id) ?? inventions[0];
  const [tab, setTab] = useState<TabKey>('overview');
  const [editShort, setEditShort] = useState(invention.shortDescription);
  const [editPublic, setEditPublic] = useState(invention.publicDescription);
  const [activeNda, setActiveNda] = useState<NdaAgreement | null>(null);
  const [previewFile, setPreviewFile] = useState<ConfidentialFile | null>(null);

  const invFiles = files.filter((f) => f.inventionId === invention.id);
  const invRequests = introRequests.filter((r) => r.inventionId === invention.id);
  const invNdas = ndas.filter((n) => n.inventionId === invention.id);
  const invLogs = activityLogs.filter((a) => a.inventionId === invention.id);

  const handleSaveListing = (e: React.FormEvent) => {
    e.preventDefault();
    updateInvention(invention.id, {
      shortDescription: editShort,
      publicDescription: editPublic,
    });
  };

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'overview', label: 'Overview' },
    { key: 'listing', label: 'Public listing' },
    { key: 'files', label: `Confidential files (${invFiles.length})` },
    { key: 'requests', label: `Company requests (${invRequests.length})` },
    { key: 'ndas', label: `NDA agreements (${invNdas.length})` },
    { key: 'activity', label: 'Activity history' },
  ];

  return (
    <ClinicianShell title={invention.title}>
      <div className="mb-6">
        <Link
          to="/clinician/inventions"
          className="inline-flex items-center gap-1.5 text-[13px] text-[#617B86] hover:text-[#27333A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to my inventions
        </Link>

        <div className="mt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <StatusBadge status={invention.status} size="md" />
              <span className="text-[12.5px] text-[#617B86]">
                {invention.category} · {invention.specialty}
              </span>
            </div>
            <h1 className="mt-2 font-sans text-[26px] font-semibold text-[#27333A]">
              {invention.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {invention.status === 'Published' && (
              <button
                type="button"
                onClick={() => updateInvention(invention.id, { status: 'Paused' })}
                className="btn-secondary px-4 py-2 text-[13px]"
              >
                <PauseCircle className="h-4 w-4" />
                Pause listing
              </button>
            )}
            {invention.status === 'Paused' && (
              <button
                type="button"
                onClick={() => updateInvention(invention.id, { status: 'Published' })}
                className="btn-secondary px-4 py-2 text-[13px]"
              >
                <PlayCircle className="h-4 w-4" />
                Resume listing
              </button>
            )}
            <Link to="/clinician/vault" className="btn-primary px-4 py-2 text-[13px]">
              <Lock className="h-3.5 w-3.5" />
              Manage vault permissions
            </Link>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-1 border-b border-[#27333A]/12 mb-6">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`px-4 py-3 text-[13px] font-medium whitespace-nowrap border-b-2 transition-colors ${
              tab === t.key
                ? 'border-[#27333A] text-[#27333A]'
                : 'border-transparent text-[#39454B]/70 hover:text-[#27333A]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'overview' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-5">
            <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-6 space-y-4">
              <div>
                <h2 className="font-sans text-[15px] font-semibold text-[#27333A]">
                  Clinical problem addressed
                </h2>
                <p className="mt-1.5 text-[14px] text-[#39454B] leading-relaxed">
                  {invention.clinicalProblem}
                </p>
              </div>
              <div className="pt-4 border-t border-[#27333A]/8">
                <h2 className="font-sans text-[15px] font-semibold text-[#27333A]">
                  How it works
                </h2>
                <p className="mt-1.5 text-[14px] text-[#39454B] leading-relaxed">
                  {invention.howItWorks}
                </p>
              </div>
              <div className="pt-4 border-t border-[#27333A]/8">
                <h2 className="font-sans text-[15px] font-semibold text-[#27333A]">
                  Existing prototypes &amp; stage
                </h2>
                <p className="mt-1.5 text-[14px] text-[#39454B]">
                  <strong>{invention.developmentStage}:</strong> {invention.existingPrototypes}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-5 space-y-3 text-[13px]">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                Listing Metadata
              </p>
              <div className="flex justify-between py-1.5 border-b border-[#27333A]/8">
                <span className="text-[#39454B]/75">Submitted</span>
                <span className="font-medium text-[#27333A]">
                  {formatDate(invention.submittedAt)}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#27333A]/8">
                <span className="text-[#39454B]/75">Published</span>
                <span className="font-medium text-[#27333A]">
                  {formatDate(invention.publishedAt)}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#27333A]/8">
                <span className="text-[#39454B]/75">Company requests</span>
                <span className="font-medium text-[#27333A]">{invRequests.length}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-[#39454B]/75">Vault files</span>
                <span className="font-medium text-[#27333A]">{invFiles.length}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'listing' && (
        <form
          onSubmit={handleSaveListing}
          className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-6 max-w-3xl space-y-4"
        >
          <p className="text-[13px] text-[#39454B]">
            Update permitted anonymous listing descriptions visible to medical device companies.
          </p>
          <div>
            <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
              Short summary
            </label>
            <textarea
              rows={2}
              value={editShort}
              onChange={(e) => setEditShort(e.target.value)}
              className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
              Public dossier overview
            </label>
            <textarea
              rows={4}
              value={editPublic}
              onChange={(e) => setEditPublic(e.target.value)}
              className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px]"
            />
          </div>
          <button type="submit" className="btn-primary px-5 py-2.5 text-[13px]">
            <Check className="h-4 w-4" />
            Save listing updates
          </button>
        </form>
      )}

      {tab === 'files' && (
        <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#27333A]/10 flex items-center justify-between">
            <p className="text-[14px] font-semibold text-[#27333A]">
              Confidential materials in private vault
            </p>
            <Link to="/clinician/vault" className="text-[12.5px] font-medium text-[#617B86] hover:underline">
              Configure per-company release →
            </Link>
          </div>
          <div className="divide-y divide-[#27333A]/8">
            {invFiles.map((f) => {
              const authCompanies = fileReleases.filter((r) => r.fileId === f.id && r.active).length;
              return (
                <div key={f.id} className="px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[14px] font-semibold text-[#27333A]">{f.name}</p>
                    <p className="text-[12px] text-[#39454B]/75">
                      {f.format} · {f.sizeLabel} · Uploaded {formatDate(f.uploadedAt)} · Authorized
                      to {authCompanies} compan{authCompanies === 1 ? 'y' : 'ies'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewFile(f)}
                    className="btn-secondary px-3.5 py-1.5 text-[12px]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'requests' && (
        <div className="space-y-3">
          {invRequests.length === 0 ? (
            <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-8 text-center text-[13.5px] text-[#39454B]">
              No company introduction requests yet for this invention.
            </div>
          ) : (
            invRequests.map((req) => {
              const comp = companies.find((c) => c.id === req.companyId);
              return (
                <div
                  key={req.id}
                  className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <p className="text-[15px] font-semibold text-[#27333A]">{comp?.name}</p>
                      <StatusBadge status={req.status} />
                    </div>
                    <p className="mt-1 text-[13px] text-[#39454B]">{req.message}</p>
                    <p className="mt-1.5 text-[11.5px] text-[#617B86]">
                      Requested {formatDateTime(req.createdAt)}
                    </p>
                  </div>
                  {req.status === 'Pending' && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => respondToIntroRequest(req.id, 'Accepted')}
                        className="btn-primary px-4 py-2 text-[12.5px]"
                      >
                        Accept introduction
                      </button>
                      <button
                        type="button"
                        onClick={() => respondToIntroRequest(req.id, 'Declined')}
                        className="btn-secondary px-4 py-2 text-[12.5px]"
                      >
                        Decline
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {tab === 'ndas' && (
        <div className="space-y-3">
          {invNdas.length === 0 ? (
            <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-8 text-center text-[13.5px] text-[#39454B]">
              No NDAs initiated yet. NDAs begin after an accepted introduction.
            </div>
          ) : (
            invNdas.map((nda) => {
              const comp = companies.find((c) => c.id === nda.companyId);
              return (
                <div
                  key={nda.id}
                  className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-5 flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <p className="text-[15px] font-semibold text-[#27333A]">{comp?.name}</p>
                      <StatusBadge status={nda.status} />
                    </div>
                    <p className="text-[12px] text-[#39454B]/75 mt-1">
                      Clinician: {nda.clinicianSigned ? 'Signed' : 'Pending'} · Company:{' '}
                      {nda.companySigned ? 'Signed' : 'Pending'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveNda(nda)}
                    className="btn-secondary px-4 py-2 text-[12.5px]"
                  >
                    <FileSignature className="h-3.5 w-3.5" />
                    {nda.clinicianSigned ? 'View NDA' : 'Review & sign NDA'}
                  </button>
                </div>
              );
            })
          )}
        </div>
      )}

      {tab === 'activity' && (
        <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] overflow-hidden">
          <div className="divide-y divide-[#27333A]/8">
            {invLogs.map((log) => (
              <div key={log.id} className="px-6 py-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[13.5px] font-semibold text-[#27333A]">
                    {log.activity} · <span className="font-normal">{log.fileName}</span>
                  </p>
                  <p className="text-[12.5px] text-[#39454B]/80">{log.details}</p>
                </div>
                <span className="text-[11.5px] text-[#617B86]">
                  {formatDateTime(log.timestamp)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeNda && (
        <NdaSigningModal
          nda={ndas.find((n) => n.id === activeNda.id) ?? activeNda}
          viewerSide="clinician"
          onClose={() => setActiveNda(null)}
        />
      )}

      {previewFile && (
        <FilePreviewModal
          file={previewFile}
          inventionTitle={invention.title}
          authorizedLabel="Clinician Vault Owner Preview"
          onDownload={() =>
            pushToast(`Simulated owner download: ${previewFile.name}`, 'Vault copy downloaded locally.')
          }
          onClose={() => setPreviewFile(null)}
        />
      )}
    </ClinicianShell>
  );
};
