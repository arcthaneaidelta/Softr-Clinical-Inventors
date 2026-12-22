import React, { useState, useMemo } from 'react';
import {
  Lock,
  Unlock,
  FileText,
  Film,
  Box,
  Compass,
  Image as ImageIcon,
  ShieldCheck,
  Eye,
  Upload,
  CheckCircle2,
  XCircle,
  Clock,
  Layers,
  AlertTriangle,
} from 'lucide-react';
import { ClinicianShell } from './ClinicianDashboardPage';
import { StatusBadge } from '../../components/common/StatusBadge';
import { FilePreviewModal } from '../../components/modals/FilePreviewModal';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ConfidentialFile } from '../../types/marketplace';
import { formatDate, formatDateTime } from '../../utils/formatters';

export const ClinicianVaultPage: React.FC = () => {
  const {
    currentClinician,
    inventions,
    files,
    companies,
    introRequests,
    ndas,
    fileReleases,
    releaseFilesToCompany,
    revokeFileAccess,
    uploadConfidentialFile,
    pushToast,
  } = useMarketplace();

  const myInventions = useMemo(
    () => inventions.filter((i) => i.clinicianId === currentClinician.id),
    [inventions, currentClinician.id]
  );

  const [selectedInvId, setSelectedInvId] = useState<string>(myInventions[0]?.id ?? 'inv-1');
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>('comp-1');
  const [selectedFileIds, setSelectedFileIds] = useState<string[]>([]);
  const [stageNote, setStageNote] = useState('Stage 3 — Engineering CAD / drawings release');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [previewFile, setPreviewFile] = useState<ConfidentialFile | null>(null);

  const selectedInvention =
    myInventions.find((i) => i.id === selectedInvId) ?? myInventions[0];

  const invFiles = useMemo(
    () => files.filter((f) => f.inventionId === selectedInvention?.id),
    [files, selectedInvention]
  );

  // Connected companies (accepted intro requests for this invention)
  const connectedCompanyEntries = useMemo(() => {
    if (!selectedInvention) return [];
    const reqs = introRequests.filter(
      (r) => r.inventionId === selectedInvention.id && r.status === 'Accepted'
    );
    return reqs.map((req) => {
      const company = companies.find((c) => c.id === req.companyId)!;
      const nda = ndas.find(
        (n) => n.inventionId === selectedInvention.id && n.companyId === req.companyId
      );
      const activeReleases = fileReleases.filter(
        (r) =>
          r.inventionId === selectedInvention.id &&
          r.companyId === req.companyId &&
          r.active
      );
      return { req, company, nda, activeReleases };
    });
  }, [selectedInvention, introRequests, companies, ndas, fileReleases]);

  const activeCompanyEntry =
    connectedCompanyEntries.find((e) => e.company.id === selectedCompanyId) ??
    connectedCompanyEntries[0];

  const invReleaseHistory = useMemo(
    () =>
      fileReleases
        .filter((r) => r.inventionId === selectedInvention?.id)
        .sort((a, b) => new Date(b.releasedAt).getTime() - new Date(a.releasedAt).getTime()),
    [fileReleases, selectedInvention]
  );

  const toggleSelectFile = (fileId: string) => {
    setSelectedFileIds((prev) =>
      prev.includes(fileId) ? prev.filter((id) => id !== fileId) : [...prev, fileId]
    );
  };

  const handleConfirmRelease = () => {
    if (!selectedInvention || !activeCompanyEntry || selectedFileIds.length === 0) return;
    const res = releaseFilesToCompany(
      selectedInvention.id,
      activeCompanyEntry.company.id,
      selectedFileIds,
      stageNote
    );
    if (!res.ok && res.reason) {
      pushToast('Cannot release files', res.reason, 'warning');
    } else {
      setSelectedFileIds([]);
    }
    setConfirmOpen(false);
  };

  const handleSimulateAddFile = () => {
    if (!selectedInvention) return;
    uploadConfidentialFile(selectedInvention.id, {
      name: `Supplemental_Test_Data_${invFiles.length + 1}.pdf`,
      format: 'PDF',
      category: 'Technical Document',
      sizeLabel: '7.4 MB',
      sizeBytes: 7759462,
      stageLabel: 'Supplemental Vault File',
      description:
        'Additional benchtop evaluation data added to the private confidential vault. Locked to all companies by default.',
      previewType: 'pdf',
    });
  };

  const getIcon = (previewType: ConfidentialFile['previewType']) => {
    if (previewType === 'video') return <Film className="h-4 w-4 text-[#617B86]" />;
    if (previewType === 'cad') return <Box className="h-4 w-4 text-[#B77D69]" />;
    if (previewType === 'drawing') return <Compass className="h-4 w-4 text-[#617B86]" />;
    if (previewType === 'image') return <ImageIcon className="h-4 w-4 text-[#617B86]" />;
    return <FileText className="h-4 w-4 text-[#617B86]" />;
  };

  const canReleaseToActiveCompany = activeCompanyEntry?.nda?.status === 'Fully signed';

  return (
    <ClinicianShell title="Confidential Invention Vault">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#27333A]/10">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#617B86] font-semibold">
            COMPANY-ISOLATED DISCLOSURE CONTROL
          </p>
          <h1 className="mt-1 font-sans text-[26px] font-semibold text-[#27333A]">
            Your confidential invention vault.
          </h1>
          <p className="mt-1 text-[14px] text-[#39454B]/80">
            You decide which companies receive access to your invention materials.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSimulateAddFile}
          className="btn-secondary px-4 py-2.5 text-[13px] shrink-0"
        >
          <Upload className="h-4 w-4" />
          Upload simulated vault file
        </button>
      </div>

      {/* Main 3-region Vault Layout */}
      <div className="mt-6 grid lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Inventions List */}
        <div className="lg:col-span-3 space-y-2.5">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold px-1">
            Your Inventions
          </p>
          {myInventions.map((inv) => {
            const count = files.filter((f) => f.inventionId === inv.id).length;
            const isSelected = inv.id === selectedInvention?.id;
            return (
              <button
                key={inv.id}
                type="button"
                onClick={() => {
                  setSelectedInvId(inv.id);
                  setSelectedFileIds([]);
                }}
                className={`w-full text-left rounded-[10px] border p-4 transition-all ${
                  isSelected
                    ? 'border-[#27333A] bg-[#27333A] text-[#F4F2ED]'
                    : 'border-[#27333A]/12 bg-[#FFFFFF] text-[#27333A] hover:border-[#617B86]'
                }`}
              >
                <p className="text-[13.5px] font-semibold leading-snug">{inv.title}</p>
                <div
                  className={`mt-2 flex items-center justify-between text-[11.5px] ${
                    isSelected ? 'text-[#DFE7E8]/75' : 'text-[#617B86]'
                  }`}
                >
                  <span>{count} files</span>
                  <span>{inv.status}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* CENTER: Files List & Multi-select */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#27333A]/10 bg-[#F4F2ED]/55 flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                  Vault Materials
                </p>
                <h2 className="font-sans text-[16px] font-semibold text-[#27333A]">
                  {selectedInvention?.title}
                </h2>
              </div>
              <span className="text-[11.5px] text-[#39454B]/75">
                {invFiles.length} total files
              </span>
            </div>

            {invFiles.length === 0 ? (
              <div className="p-8 text-center text-[13px] text-[#39454B]/75">
                No confidential files uploaded for this invention yet.
              </div>
            ) : (
              <div className="divide-y divide-[#27333A]/8">
                {invFiles.map((file) => {
                  const activeRecs = fileReleases.filter((r) => r.fileId === file.id && r.active);
                  const releasedToSelected =
                    activeCompanyEntry &&
                    activeRecs.some((r) => r.companyId === activeCompanyEntry.company.id);
                  const isChecked = selectedFileIds.includes(file.id);

                  return (
                    <div
                      key={file.id}
                      className={`px-5 py-4 transition-colors hover:bg-[#F4F2ED]/45 ${
                        isChecked ? 'bg-[#DFE7E8]/35' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          disabled={!canReleaseToActiveCompany || Boolean(releasedToSelected)}
                          checked={isChecked}
                          onChange={() => toggleSelectFile(file.id)}
                          className="mt-1 h-4 w-4 accent-[#27333A] rounded disabled:opacity-35"
                          aria-label={`Select ${file.name} for release`}
                        />

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            {getIcon(file.previewType)}
                            <p className="text-[13.5px] font-semibold text-[#27333A] truncate">
                              {file.name}
                            </p>
                          </div>
                          <p className="mt-1 text-[12px] text-[#39454B]/75">
                            {file.format} · {file.sizeLabel} · Uploaded {formatDate(file.uploadedAt)}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            {activeRecs.length > 0 ? (
                              <span className="text-[11px] px-2 py-0.5 rounded bg-[#DFE7E8] text-[#27333A] font-medium inline-flex items-center gap-1">
                                <Unlock className="h-3 w-3 text-[#617B86]" />
                                Authorized to {activeRecs.length} compan
                                {activeRecs.length === 1 ? 'y' : 'ies'}
                              </span>
                            ) : (
                              <span className="text-[11px] px-2 py-0.5 rounded bg-[#E6E0D6]/80 text-[#39454B] inline-flex items-center gap-1">
                                <Lock className="h-3 w-3" />
                                Private (0 companies)
                              </span>
                            )}
                            {releasedToSelected && (
                              <span className="text-[11px] font-medium text-[#617B86]">
                                Released to {activeCompanyEntry.company.name}
                              </span>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setPreviewFile(file)}
                          className="p-2 rounded-[7px] border border-[#27333A]/12 text-[#39454B] hover:text-[#27333A] hover:bg-[#FFFFFF]"
                          title="Preview file"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Multi-select release bar */}
            {activeCompanyEntry && (
              <div className="p-4 border-t border-[#27333A]/10 bg-[#F4F2ED]/65 space-y-3">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-semibold text-[#27333A]">
                    Select files to release to {activeCompanyEntry.company.name}
                  </span>
                  <span className="text-[#617B86]">{selectedFileIds.length} selected</span>
                </div>

                {canReleaseToActiveCompany ? (
                  <>
                    <input
                      type="text"
                      value={stageNote}
                      onChange={(e) => setStageNote(e.target.value)}
                      placeholder="Stage note (e.g. Stage 2 — Prototype demonstration)"
                      className="w-full rounded-[7px] border border-[#27333A]/18 bg-[#FFFFFF] px-3 py-2 text-[12.5px] focus:border-[#617B86] focus:outline-none"
                    />
                    <button
                      type="button"
                      disabled={selectedFileIds.length === 0}
                      onClick={() => setConfirmOpen(true)}
                      className="btn-primary w-full py-2.5 text-[13px] disabled:opacity-45 disabled:pointer-events-none"
                    >
                      Release {selectedFileIds.length || ''} selected file
                      {selectedFileIds.length === 1 ? '' : 's'} to {activeCompanyEntry.company.name}
                    </button>
                  </>
                ) : (
                  <p className="text-[12px] text-[#845242] bg-[#B77D69]/12 border border-[#B77D69]/25 rounded-[7px] px-3 py-2">
                    Release controls remain locked until {activeCompanyEntry.company.name}’s
                    invention-specific NDA is fully signed by both parties.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Staged Disclosure History */}
          <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-5">
            <div className="flex items-center gap-2 mb-3">
              <Layers className="h-4 w-4 text-[#617B86]" />
              <h3 className="font-sans text-[14px] font-semibold text-[#27333A]">
                Staged release history
              </h3>
            </div>
            {invReleaseHistory.length === 0 ? (
              <p className="text-[12.5px] text-[#39454B]/70">
                No files have been released for this invention yet.
              </p>
            ) : (
              <div className="space-y-2.5">
                {invReleaseHistory.map((rel) => {
                  const fileObj = files.find((f) => f.id === rel.fileId);
                  const compObj = companies.find((c) => c.id === rel.companyId);
                  return (
                    <div
                      key={rel.id}
                      className="rounded-[8px] border border-[#27333A]/10 bg-[#F4F2ED]/45 px-3.5 py-2.5 flex items-start justify-between gap-3 text-[12px]"
                    >
                      <div>
                        <p className="font-semibold text-[#27333A]">
                          Stage {rel.stageNumber} · {fileObj?.name}
                        </p>
                        <p className="text-[#39454B]/80">
                          {compObj?.name} — {rel.stageNote}
                        </p>
                        <p className="text-[11px] text-[#617B86] mt-0.5">
                          {formatDateTime(rel.releasedAt)}
                          {!rel.active && rel.revokedAt
                            ? ` · Revoked ${formatDateTime(rel.revokedAt)}`
                            : ''}
                        </p>
                      </div>
                      <StatusBadge status={rel.active ? 'Granted' : 'Revoked'} />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Company-Specific Access Panel */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
              Company-Specific Permissions
            </p>
            <h2 className="font-sans text-[16px] font-semibold text-[#27333A] mt-0.5">
              Independent access per company
            </h2>
            <p className="mt-1 text-[12.5px] text-[#39454B]/80 leading-relaxed">
              Select a company below to inspect its NDA status, manage its released files, or
              revoke individual permissions.
            </p>

            {connectedCompanyEntries.length === 0 ? (
              <div className="mt-4 rounded-[8px] border border-[#27333A]/10 bg-[#F4F2ED]/60 p-4 text-[12.5px] text-[#39454B]">
                No companies have an accepted introduction for this invention yet.
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {connectedCompanyEntries.map(({ company, nda, activeReleases }) => {
                  const isSelected = activeCompanyEntry?.company.id === company.id;
                  const ndaSigned = nda?.status === 'Fully signed';
                  const accessLabel = !ndaSigned
                    ? 'Locked'
                    : activeReleases.length > 0
                      ? 'Granted'
                      : 'Not granted';

                  return (
                    <div
                      key={company.id}
                      onClick={() => {
                        setSelectedCompanyId(company.id);
                        setSelectedFileIds([]);
                      }}
                      className={`rounded-[10px] border p-4 cursor-pointer transition-all ${
                        isSelected
                          ? 'border-[#27333A] bg-[#F4F2ED]/80 shadow-xs'
                          : 'border-[#27333A]/12 bg-[#FFFFFF] hover:border-[#617B86]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[14px] font-semibold text-[#27333A]">{company.name}</p>
                          <p className="text-[11.5px] text-[#617B86]">{company.companyType}</p>
                        </div>
                        <StatusBadge status={accessLabel} />
                      </div>

                      <div className="mt-3 grid grid-cols-3 gap-2 text-[11.5px] pt-2.5 border-t border-[#27333A]/8">
                        <div>
                          <span className="text-[#39454B]/65 block">NDA</span>
                          <span className="font-medium text-[#27333A] inline-flex items-center gap-1 mt-0.5">
                            {ndaSigned ? (
                              <>
                                <CheckCircle2 className="h-3 w-3 text-[#617B86]" />
                                Signed
                              </>
                            ) : (
                              <>
                                <Clock className="h-3 w-3 text-[#B77D69]" />
                                Pending
                              </>
                            )}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#39454B]/65 block">Access</span>
                          <span className="font-medium text-[#27333A] block mt-0.5">
                            {accessLabel}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#39454B]/65 block">Files released</span>
                          <span className="font-semibold text-[#27333A] block mt-0.5">
                            {activeReleases.length}
                          </span>
                        </div>
                      </div>

                      {/* Released files list with Revoke control */}
                      {isSelected && activeReleases.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-[#27333A]/10 space-y-2">
                          <p className="text-[11px] uppercase tracking-wider text-[#617B86] font-semibold">
                            Authorized for {company.name}
                          </p>
                          {activeReleases.map((rel) => {
                            const f = files.find((x) => x.id === rel.fileId);
                            return (
                              <div
                                key={rel.id}
                                className="flex items-center justify-between gap-2 text-[12px] bg-[#FFFFFF] rounded-[7px] px-3 py-2 border border-[#27333A]/10"
                              >
                                <span className="truncate font-medium text-[#27333A]">
                                  {f?.name}
                                </span>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    revokeFileAccess(rel.id);
                                  }}
                                  className="text-[11px] text-[#B77D69] hover:text-[#27333A] inline-flex items-center gap-1 shrink-0"
                                >
                                  <XCircle className="h-3.5 w-3.5" />
                                  Revoke
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="rounded-[10px] border border-[#27333A]/10 bg-[#DFE7E8]/45 p-4 flex items-start gap-2.5 text-[12px] text-[#39454B]">
            <ShieldCheck className="h-4 w-4 text-[#617B86] mt-0.5 shrink-0" />
            <span>
              <strong>Company Isolation:</strong> Releasing a file to MedAxis Technologies never
              exposes it to NovaMed Devices or Surgical Innovation Group. Switch to NovaMed in the
              Demo Switcher to verify.
            </span>
          </div>
        </div>
      </div>

      {/* Release Confirmation Dialog */}
      {confirmOpen && activeCompanyEntry && (
        <div
          className="fixed inset-0 z-[80] bg-[#27333A]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#FFFFFF] border border-[#27333A]/15 rounded-[12px] max-w-lg w-full p-6 shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-full bg-[#DFE7E8] flex items-center justify-center shrink-0">
                <AlertTriangle className="h-5 w-5 text-[#617B86]" />
              </div>
              <div>
                <h3 className="font-sans text-[17px] font-semibold text-[#27333A]">
                  Confirm company-specific file release
                </h3>
                <p className="mt-2 text-[13.5px] text-[#39454B] leading-relaxed">
                  You are granting access to the selected files for{' '}
                  <strong>{activeCompanyEntry.company.name}</strong> only.
                </p>
                <p className="mt-1.5 text-[12.5px] text-[#617B86]">
                  Other companies will not receive these files through this simulated workflow.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-[8px] bg-[#F4F2ED] border border-[#27333A]/10 p-3.5 text-[12.5px]">
              <p className="font-semibold text-[#27333A] mb-1.5">Files being released:</p>
              <ul className="space-y-1 text-[#39454B]">
                {selectedFileIds.map((fid) => {
                  const f = invFiles.find((x) => x.id === fid);
                  return (
                    <li key={fid}>
                      • {f?.name} ({f?.sizeLabel})
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="btn-secondary px-4 py-2 text-[13px]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmRelease}
                className="btn-primary px-5 py-2 text-[13px]"
              >
                Confirm file release
              </button>
            </div>
          </div>
        </div>
      )}

      {previewFile && selectedInvention && (
        <FilePreviewModal
          file={previewFile}
          inventionTitle={selectedInvention.title}
          authorizedLabel="Clinician Vault Owner Preview"
          onDownload={() =>
            pushToast(`Simulated download: ${previewFile.name}`, 'Downloaded from clinician vault.')
          }
          onClose={() => setPreviewFile(null)}
        />
      )}
    </ClinicianShell>
  );
};
