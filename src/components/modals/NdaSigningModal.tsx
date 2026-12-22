import React, { useState } from 'react';
import { X, FileCheck2, ShieldAlert, CheckCircle2, Clock } from 'lucide-react';
import { NdaAgreement } from '../../types/marketplace';
import { useMarketplace } from '../../context/MarketplaceContext';
import { formatDateTime } from '../../utils/formatters';
import { StatusBadge } from '../common/StatusBadge';

interface NdaSigningModalProps {
  nda: NdaAgreement;
  viewerSide: 'clinician' | 'company';
  onClose: () => void;
}

export const NdaSigningModal: React.FC<NdaSigningModalProps> = ({
  nda,
  viewerSide,
  onClose,
}) => {
  const { inventions, clinicians, companies, signNda } = useMarketplace();
  const invention = inventions.find((i) => i.id === nda.inventionId);
  const clinician = clinicians.find((c) => c.id === nda.clinicianId);
  const company = companies.find((c) => c.id === nda.companyId);

  const defaultSig =
    viewerSide === 'clinician'
      ? clinician?.fullName ?? 'Dr. Olivia Morgan'
      : `${company?.contactName ?? 'Authorized Signatory'}, ${company?.name ?? ''}`;

  const [acknowledged, setAcknowledged] = useState(false);
  const [signature, setSignature] = useState(defaultSig);

  const alreadySignedThisSide =
    viewerSide === 'clinician' ? nda.clinicianSigned : nda.companySigned;

  const handleSign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!acknowledged || !signature.trim()) return;
    signNda(nda.id, viewerSide, signature.trim());
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-[#27333A]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nda-modal-title"
    >
      <div className="bg-[#FFFFFF] border border-[#27333A]/15 rounded-[12px] w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden shadow-[0_30px_70px_-20px_rgba(39,51,58,0.45)]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#27333A]/10 bg-[#F4F2ED]/60 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                Invention-Specific NDA
              </span>
              <StatusBadge status={nda.status} />
            </div>
            <h2 id="nda-modal-title" className="mt-1 font-serif text-[22px] text-[#27333A]">
              Mutual Non-Disclosure Agreement — {invention?.title}
            </h2>
            <p className="text-[12.5px] text-[#39454B]/80 mt-0.5">
              {nda.documentVersion} · Scoped exclusively to this invention and {company?.name}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-[8px] text-[#39454B]/70 hover:text-[#27333A] hover:bg-[#E6E0D6]/60 transition-colors"
            aria-label="Close NDA dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* Demo Notice */}
          <div className="rounded-[8px] border border-[#B77D69]/30 bg-[#B77D69]/8 px-4 py-3 flex items-start gap-3">
            <ShieldAlert className="h-4 w-4 text-[#B77D69] mt-0.5 shrink-0" />
            <p className="text-[12.5px] text-[#27333A]/85 leading-relaxed">
              <strong>Simulated Demo Workflow:</strong> Signatures captured here demonstrate the
              Invendue invention-specific NDA flow and are not legally binding electronic
              signatures. Production agreements use attorney-reviewed legal documents and verified
              e-signature infrastructure.
            </p>
          </div>

          {/* Parties summary */}
          <div className="grid sm:grid-cols-2 gap-3.5">
            <div className="rounded-[10px] border border-[#27333A]/12 bg-[#F4F2ED]/50 p-4">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#617B86] font-semibold">
                Disclosing Party (Clinician Inventor)
              </p>
              <p className="text-[14px] font-semibold text-[#27333A] mt-1">
                {clinician?.fullName}
              </p>
              <p className="text-[12px] text-[#39454B]/80">
                {clinician?.role} · {clinician?.specialty}
              </p>
              <div className="mt-3 pt-2.5 border-t border-[#27333A]/10 flex items-center gap-2 text-[12px]">
                {nda.clinicianSigned ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#617B86]" />
                    <span className="text-[#27333A] font-medium">
                      Signed by {nda.clinicianSignatureName} ({formatDateTime(nda.clinicianSignedAt)})
                    </span>
                  </>
                ) : (
                  <>
                    <Clock className="h-3.5 w-3.5 text-[#B77D69]" />
                    <span className="text-[#845242]">Awaiting clinician signature</span>
                  </>
                )}
              </div>
            </div>

            <div className="rounded-[10px] border border-[#27333A]/12 bg-[#F4F2ED]/50 p-4">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#617B86] font-semibold">
                Receiving Party (Medical Device Company)
              </p>
              <p className="text-[14px] font-semibold text-[#27333A] mt-1">{company?.name}</p>
              <p className="text-[12px] text-[#39454B]/80">
                {company?.contactName} · {company?.contactRole}
              </p>
              <div className="mt-3 pt-2.5 border-t border-[#27333A]/10 flex items-center gap-2 text-[12px]">
                {nda.companySigned ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#617B86]" />
                    <span className="text-[#27333A] font-medium">
                      Signed by {nda.companySignatureName} ({formatDateTime(nda.companySignedAt)})
                    </span>
                  </>
                ) : (
                  <>
                    <Clock className="h-3.5 w-3.5 text-[#B77D69]" />
                    <span className="text-[#845242]">Awaiting company signature</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Scrollable Simulated Agreement Document */}
          <div className="rounded-[10px] border border-[#27333A]/15 bg-[#FFFFFF]">
            <div className="px-4 py-2.5 border-b border-[#27333A]/10 bg-[#F4F2ED]/50 flex items-center justify-between">
              <span className="text-[11.5px] font-semibold text-[#27333A]">
                Illustrative Mutual Non-Disclosure Agreement Preview
              </span>
              <span className="text-[11px] text-[#617B86]">Scroll to review</span>
            </div>
            <div className="max-h-52 overflow-y-auto px-5 py-4 text-[12.5px] leading-relaxed text-[#39454B] space-y-3">
              <p className="font-semibold text-[#27333A]">
                1. Purpose and Scoped Invention Coverage
              </p>
              <p>
                This illustrative Mutual Non-Disclosure Agreement governs confidential technical,
                clinical, design, CAD, prototype, and commercial evaluation materials relating
                solely to the invention titled <strong>“{invention?.title}”</strong> (Reference ID:{' '}
                <code>{invention?.id}</code>) exchanged between <strong>{clinician?.fullName}</strong>{' '}
                and <strong>{company?.name}</strong> through the Invendue platform.
              </p>
              <p className="font-semibold text-[#27333A]">
                2. Staged Disclosure and Independent Company Access
              </p>
              <p>
                Execution of this agreement does not compel the Disclosing Party to release all
                materials immediately. Confidential files are released solely at the Disclosing
                Party’s discretion, individually or in stages, and remain strictly scoped to the
                named Receiving Party.
              </p>
              <p className="font-semibold text-[#27333A]">
                3. Non-Use, Non-Disclosure, and No Implied License
              </p>
              <p>
                The Receiving Party agrees to evaluate released materials solely to determine
                interest in a potential licensing, development, or commercialization relationship.
                No intellectual property ownership, patent right, or commercial license is granted
                by disclosure under this agreement.
              </p>
              <p className="font-semibold text-[#27333A]">
                4. Auditability and Revocation
              </p>
              <p>
                Access permissions, document views, downloads, and permission revocations are
                recorded in the platform audit ledger for transparency between both parties.
              </p>
            </div>
          </div>

          {/* Completed state or Signing form */}
          {nda.status === 'Fully signed' ? (
            <div className="rounded-[10px] border border-[#617B86]/35 bg-[#DFE7E8]/55 p-5 flex items-start gap-3.5">
              <FileCheck2 className="h-5 w-5 text-[#617B86] mt-0.5 shrink-0" />
              <div>
                <p className="text-[15px] font-semibold text-[#27333A]">NDA completed.</p>
                <p className="text-[13px] text-[#39454B] mt-1">
                  Both parties have completed simulated signatures on{' '}
                  {formatDateTime(nda.completedAt)}. The confidential file-release workflow can now
                  be demonstrated in the Confidential Invention Vault.
                </p>
              </div>
            </div>
          ) : alreadySignedThisSide ? (
            <div className="rounded-[10px] border border-[#27333A]/15 bg-[#F4F2ED] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-[13.5px] font-semibold text-[#27333A]">
                  Your side has signed this simulated NDA.
                </p>
                <p className="text-[12px] text-[#39454B]/80 mt-0.5">
                  Waiting for the {viewerSide === 'clinician' ? 'company' : 'clinician'} to
                  complete their signature. You can switch accounts in the Demo Switcher to sign as
                  the other party.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSign} className="space-y-4 pt-1">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acknowledged}
                  onChange={(e) => setAcknowledged(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-[#27333A]/30 accent-[#27333A]"
                  required
                />
                <span className="text-[12.5px] text-[#39454B] leading-relaxed">
                  I acknowledge that I have reviewed this illustrative invention-specific NDA for{' '}
                  <strong>{invention?.title}</strong> and understand this is a simulated demo
                  signature interaction.
                </span>
              </label>

              <div>
                <label
                  htmlFor="nda-signature-input"
                  className="block text-[12px] font-medium text-[#27333A] mb-1.5"
                >
                  Simulated Electronic Signature (Type full name)
                </label>
                <input
                  id="nda-signature-input"
                  type="text"
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                  placeholder="Type your full name"
                  className="w-full rounded-[8px] border border-[#27333A]/22 bg-[#FFFFFF] px-3.5 py-2.5 text-[15px] font-serif italic text-[#27333A] focus:border-[#617B86] focus:outline-none"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-secondary px-4 py-2.5 text-[13px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!acknowledged || !signature.trim()}
                  className="btn-primary px-5 py-2.5 text-[13px] disabled:opacity-45 disabled:pointer-events-none"
                >
                  Sign agreement (Demo)
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
