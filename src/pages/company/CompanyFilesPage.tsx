import React, { useState } from 'react';
import {
  Lock,
  Unlock,
  FileText,
  Film,
  Box,
  Compass,
  Image as ImageIcon,
  Eye,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CompanyShell } from './CompanyDashboardPage';
import { StatusBadge } from '../../components/common/StatusBadge';
import { FilePreviewModal } from '../../components/modals/FilePreviewModal';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ConfidentialFile } from '../../types/marketplace';
import { formatDate } from '../../utils/formatters';

export const CompanyFilesPage: React.FC = () => {
  const {
    currentCompany,
    introRequests,
    inventions,
    files,
    ndas,
    canCompanyAccessFile,
    recordFileInteraction,
    pushToast,
  } = useMarketplace();

  const [previewState, setPreviewState] = useState<{
    file: ConfidentialFile;
    inventionTitle: string;
  } | null>(null);
  const [lockedNoticeFile, setLockedNoticeFile] = useState<string | null>(null);

  const acceptedIntros = introRequests.filter(
    (r) => r.companyId === currentCompany.id && r.status === 'Accepted'
  );

  const handleFileClick = (file: ConfidentialFile, inventionTitle: string) => {
    const allowed = canCompanyAccessFile(currentCompany.id, file.id);
    if (!allowed) {
      setLockedNoticeFile(file.name);
      pushToast(
        'This file has not been released to your company.',
        'Confidential materials remain locked until explicitly released by the clinician under a signed NDA.',
        'warning'
      );
      return;
    }

    setLockedNoticeFile(null);
    recordFileInteraction(currentCompany.id, file.id, 'File viewed');
    setPreviewState({ file, inventionTitle });
  };

  const getIcon = (previewType: ConfidentialFile['previewType']) => {
    if (previewType === 'video') return <Film className="h-4 w-4 text-[#617B86]" />;
    if (previewType === 'cad') return <Box className="h-4 w-4 text-[#B77D69]" />;
    if (previewType === 'drawing') return <Compass className="h-4 w-4 text-[#617B86]" />;
    if (previewType === 'image') return <ImageIcon className="h-4 w-4 text-[#617B86]" />;
    return <FileText className="h-4 w-4 text-[#617B86]" />;
  };

  return (
    <CompanyShell title="Authorized Files">
      <div className="pb-6 border-b border-[#27333A]/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#617B86] font-semibold">
            COMPANY-ISOLATED DOCUMENT ACCESS · {currentCompany.name.toUpperCase()}
          </p>
          <h1 className="mt-1 font-sans text-[26px] font-semibold text-[#27333A]">
            Authorized confidential files
          </h1>
          <p className="mt-1 text-[13.5px] text-[#39454B]/80">
            Only files explicitly released to <strong>{currentCompany.name}</strong> under a
            completed invention-specific NDA are accessible here.
          </p>
        </div>
      </div>

      {lockedNoticeFile && (
        <div className="mt-5 rounded-[10px] border border-[#B77D69]/40 bg-[#B77D69]/10 px-5 py-4 flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 text-[#B77D69] mt-0.5 shrink-0" />
          <div>
            <p className="text-[14px] font-semibold text-[#27333A]">
              This file has not been released to your company.
            </p>
            <p className="text-[12.5px] text-[#39454B] mt-0.5">
              <code>{lockedNoticeFile}</code> remains strictly unavailable for{' '}
              <strong>{currentCompany.name}</strong>. Files released to other companies are never
              shared across accounts.
            </p>
          </div>
        </div>
      )}

      {acceptedIntros.length === 0 ? (
        <div className="mt-6 rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-10 text-center text-[14px] text-[#39454B]">
          No accepted introductions with confidential vaults yet.
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {acceptedIntros.map((intro) => {
            const inv = inventions.find((i) => i.id === intro.inventionId);
            if (!inv) return null;
            const nda = ndas.find(
              (n) => n.inventionId === inv.id && n.companyId === currentCompany.id
            );
            const invFiles = files.filter((f) => f.inventionId === inv.id);
            const authorizedFiles = invFiles.filter((f) =>
              canCompanyAccessFile(currentCompany.id, f.id)
            );
            const lockedFiles = invFiles.filter(
              (f) => !canCompanyAccessFile(currentCompany.id, f.id)
            );

            return (
              <section
                key={intro.id}
                className="rounded-[12px] border border-[#27333A]/14 bg-[#FFFFFF] overflow-hidden"
              >
                <div className="px-6 py-4 bg-[#F4F2ED]/70 border-b border-[#27333A]/10 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                      Connected Invention
                    </p>
                    <h2 className="font-sans text-[18px] font-semibold text-[#27333A]">
                      {inv.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <StatusBadge status={`NDA: ${nda?.status ?? 'Pending'}`} />
                    <StatusBadge
                      status={`${authorizedFiles.length} of ${invFiles.length} Authorized`}
                    />
                  </div>
                </div>

                <div className="p-6 grid lg:grid-cols-2 gap-6">
                  {/* Authorized Column */}
                  <div>
                    <h3 className="text-[12px] uppercase tracking-[0.14em] text-[#617B86] font-semibold mb-3 flex items-center gap-1.5">
                      <Unlock className="h-3.5 w-3.5" />
                      Authorized files ({authorizedFiles.length})
                    </h3>
                    {authorizedFiles.length === 0 ? (
                      <div className="rounded-[8px] border border-[#27333A]/10 bg-[#F4F2ED]/50 p-5 text-[13px] text-[#39454B]">
                        The clinician has not released any files to{' '}
                        <strong>{currentCompany.name}</strong> yet. Switch to{' '}
                        <em>Dr. Olivia Morgan → Confidential Vault</em> to release files to this
                        company.
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {authorizedFiles.map((f) => (
                          <div
                            key={f.id}
                            className="rounded-[8px] border border-[#617B86]/35 bg-[#DFE7E8]/25 p-4 flex items-center justify-between gap-3"
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <div className="mt-0.5">{getIcon(f.previewType)}</div>
                              <div className="min-w-0">
                                <p className="text-[13.5px] font-semibold text-[#27333A] truncate">
                                  {f.name}
                                </p>
                                <p className="text-[11.5px] text-[#39454B]/75">
                                  {f.format} · {f.sizeLabel} · Added {formatDate(f.uploadedAt)}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleFileClick(f, inv.title)}
                              className="btn-primary px-3.5 py-2 text-[12px] shrink-0"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              Open
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Locked Column */}
                  <div>
                    <h3 className="text-[12px] uppercase tracking-[0.14em] text-[#39454B]/70 font-semibold mb-3 flex items-center gap-1.5">
                      <Lock className="h-3.5 w-3.5" />
                      Locked / Unavailable files ({lockedFiles.length})
                    </h3>
                    {lockedFiles.length === 0 ? (
                      <div className="rounded-[8px] border border-[#27333A]/10 bg-[#F4F2ED]/40 p-5 text-[13px] text-[#617B86]">
                        All vault files for this invention have been released to your company.
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {lockedFiles.map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => handleFileClick(f, inv.title)}
                            className="w-full text-left rounded-[8px] border border-[#27333A]/12 bg-[#F4F2ED]/65 p-4 flex items-center justify-between gap-3 opacity-80 hover:opacity-100 hover:border-[#B77D69]/45 transition-all"
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <Lock className="h-4 w-4 text-[#39454B]/60 mt-0.5 shrink-0" />
                              <div className="min-w-0">
                                <p className="text-[13.5px] font-medium text-[#39454B] truncate">
                                  {f.name}
                                </p>
                                <p className="text-[11.5px] text-[#39454B]/65">
                                  {f.format} · {f.sizeLabel} · Not released to {currentCompany.name}
                                </p>
                              </div>
                            </div>
                            <span className="text-[11px] font-medium px-2.5 py-1 rounded bg-[#E6E0D6] text-[#39454B] shrink-0">
                              Locked
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}

      <div className="mt-6 rounded-[10px] border border-[#27333A]/10 bg-[#DFE7E8]/40 p-4 flex items-start gap-2.5 text-[12px] text-[#39454B]">
        <ShieldCheck className="h-4 w-4 text-[#617B86] mt-0.5 shrink-0" />
        <span>
          Production architecture enforces server-side permission checks, invention-specific NDA
          verification, and expiring signed URLs from private object storage — never relying on
          client-side UI visibility alone.
        </span>
      </div>

      {previewState && (
        <FilePreviewModal
          file={previewState.file}
          inventionTitle={previewState.inventionTitle}
          authorizedLabel={`Authorized for ${currentCompany.name} under signed NDA`}
          onDownload={() => {
            recordFileInteraction(currentCompany.id, previewState.file.id, 'File downloaded');
          }}
          onClose={() => setPreviewState(null)}
        />
      )}
    </CompanyShell>
  );
};
