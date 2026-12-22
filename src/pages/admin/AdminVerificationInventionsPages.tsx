import React, { useState } from 'react';
import {
  Check,
  X,
  FileText,
  MessageSquare,
  EyeOff,
  Lock,
} from 'lucide-react';
import { AdminShell } from './AdminDashboardPage';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ClinicianProfile, Invention, InventionStatus } from '../../types/marketplace';
import { formatDate } from '../../utils/formatters';

export const AdminCliniciansPage: React.FC = () => {
  const { clinicians, inventions } = useMarketplace();

  return (
    <AdminShell title="Registered Clinicians">
      <div className="pb-6 border-b border-[#27333A]/10">
        <h1 className="font-sans text-[24px] font-semibold text-[#27333A]">
          Registered clinicians
        </h1>
        <p className="mt-1 text-[13.5px] text-[#39454B]/80">
          Directory of clinician inventors and their current verification state.
        </p>
      </div>

      <div className="mt-6 rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#27333A]/10 bg-[#F4F2ED]/65 text-[11px] uppercase tracking-wider text-[#617B86]">
                <th className="py-3.5 px-4 font-semibold">Clinician</th>
                <th className="py-3.5 px-4 font-semibold">Role &amp; Specialty</th>
                <th className="py-3.5 px-4 font-semibold">License</th>
                <th className="py-3.5 px-4 font-semibold">Inventions</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
                <th className="py-3.5 px-4 font-semibold">Submitted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27333A]/8">
              {clinicians.map((c) => {
                const count = inventions.filter((i) => i.clinicianId === c.id).length;
                return (
                  <tr key={c.id} className="hover:bg-[#F4F2ED]/40">
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#27333A]">{c.fullName}</p>
                      <p className="text-[11.5px] text-[#617B86]">{c.email}</p>
                    </td>
                    <td className="py-3.5 px-4 text-[#39454B]">
                      {c.role} · {c.specialty}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[12px] text-[#27333A]">
                      {c.licenseNumber} ({c.licensingState})
                    </td>
                    <td className="py-3.5 px-4 text-[#27333A] font-medium">{count}</td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={c.verificationStatus} />
                    </td>
                    <td className="py-3.5 px-4 text-[#39454B]/75">{formatDate(c.submittedAt)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
};

export const AdminVerificationPage: React.FC = () => {
  const { clinicians, updateClinicianVerification } = useMarketplace();
  const [selectedId, setSelectedId] = useState<string | null>(
    clinicians.find((c) => c.verificationStatus === 'Pending verification')?.id ??
      clinicians[0]?.id ??
      null
  );
  const [notes, setNotes] = useState('');

  const selected: ClinicianProfile | undefined = clinicians.find((c) => c.id === selectedId);

  const handleDecision = (
    status: 'Verified' | 'Rejected' | 'Additional info requested'
  ) => {
    if (!selected) return;
    updateClinicianVerification(
      selected.id,
      status,
      notes.trim() || `Marked as ${status} by Invendue verification team.`
    );
    setNotes('');
  };

  return (
    <AdminShell title="Clinician Verification">
      <div className="pb-6 border-b border-[#27333A]/10">
        <h1 className="font-sans text-[24px] font-semibold text-[#27333A]">
          Clinician credential verification
        </h1>
        <p className="mt-1 text-[13.5px] text-[#39454B]/80">
          Inspect submitted licenses and credentials before authorizing clinician accounts to list
          inventions.
        </p>
      </div>

      <div className="mt-6 grid lg:grid-cols-12 gap-6 items-start">
        {/* Applications Table */}
        <div className="lg:col-span-7 rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#27333A]/10 bg-[#F4F2ED]/65 text-[11px] uppercase tracking-wider text-[#617B86]">
                  <th className="py-3 px-4 font-semibold">Name</th>
                  <th className="py-3 px-4 font-semibold">Role / Specialty</th>
                  <th className="py-3 px-4 font-semibold">License #</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27333A]/8">
                {clinicians.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => {
                      setSelectedId(c.id);
                      setNotes(c.reviewNotes || '');
                    }}
                    className={`cursor-pointer transition-colors ${
                      selected?.id === c.id ? 'bg-[#DFE7E8]/45' : 'hover:bg-[#F4F2ED]/45'
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#27333A]">{c.fullName}</p>
                      <p className="text-[11px] text-[#617B86]">{formatDate(c.submittedAt)}</p>
                    </td>
                    <td className="py-3.5 px-4 text-[#39454B]">
                      {c.role}
                      <span className="block text-[11.5px] text-[#617B86]">{c.specialty}</span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[12px] text-[#27333A]">
                      {c.licenseNumber}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={c.verificationStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Review Drawer/Panel */}
        <div className="lg:col-span-5">
          {selected ? (
            <div className="rounded-[12px] border border-[#27333A]/14 bg-[#FFFFFF] p-6 space-y-5">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#27333A]/10">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                    Credential Review Dossier
                  </p>
                  <h2 className="mt-1 font-sans text-[19px] font-semibold text-[#27333A]">
                    {selected.fullName}
                  </h2>
                </div>
                <StatusBadge status={selected.verificationStatus} size="md" />
              </div>

              <dl className="grid grid-cols-2 gap-3 text-[12.5px]">
                <div>
                  <dt className="text-[#617B86]">Role</dt>
                  <dd className="font-medium text-[#27333A]">{selected.role}</dd>
                </div>
                <div>
                  <dt className="text-[#617B86]">Specialty</dt>
                  <dd className="font-medium text-[#27333A]">{selected.specialty}</dd>
                </div>
                <div>
                  <dt className="text-[#617B86]">License Number</dt>
                  <dd className="font-mono font-medium text-[#27333A]">{selected.licenseNumber}</dd>
                </div>
                <div>
                  <dt className="text-[#617B86]">Jurisdiction</dt>
                  <dd className="font-medium text-[#27333A]">{selected.licensingState}</dd>
                </div>
                <div>
                  <dt className="text-[#617B86]">Experience</dt>
                  <dd className="font-medium text-[#27333A]">{selected.yearsExperience} years</dd>
                </div>
                <div>
                  <dt className="text-[#617B86]">Employer</dt>
                  <dd className="font-medium text-[#27333A]">{selected.employer}</dd>
                </div>
              </dl>

              {/* Mock uploaded credential previews */}
              <div>
                <p className="text-[11.5px] uppercase tracking-wider text-[#617B86] font-semibold mb-2">
                  Uploaded Credential Documents (Mock)
                </p>
                <div className="space-y-2">
                  {selected.documents.map((doc) => (
                    <div
                      key={doc.name}
                      className="rounded-[8px] border border-[#27333A]/10 bg-[#F4F2ED]/60 px-3.5 py-2.5 flex items-center justify-between gap-2 text-[12px]"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText className="h-4 w-4 text-[#617B86] shrink-0" />
                        <span className="truncate font-medium text-[#27333A]">{doc.name}</span>
                      </div>
                      <span className="text-[#617B86] shrink-0">{doc.size}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Admin review notes
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Enter license verification notes..."
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3 py-2 text-[13px]"
                />
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleDecision('Verified')}
                  className="btn-primary px-4 py-2 text-[12.5px] flex-1"
                >
                  <Check className="h-3.5 w-3.5" />
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => handleDecision('Additional info requested')}
                  className="btn-secondary px-3.5 py-2 text-[12.5px]"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Request info
                </button>
                <button
                  type="button"
                  onClick={() => handleDecision('Rejected')}
                  className="px-3.5 py-2 rounded-[8px] border border-[#B77D69]/40 text-[#845242] hover:bg-[#B77D69]/10 text-[12.5px] font-medium inline-flex items-center gap-1"
                >
                  <X className="h-3.5 w-3.5" />
                  Reject
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </AdminShell>
  );
};

export const AdminInventionsPage: React.FC = () => {
  const { inventions, clinicians, files, updateInventionStatus } = useMarketplace();
  const [filter, setFilter] = useState<'All' | InventionStatus>('All');
  const [selectedId, setSelectedId] = useState<string>(
    inventions.find((i) => i.status === 'Pending review')?.id ?? inventions[0]?.id ?? ''
  );
  const [reviewNote, setReviewNote] = useState('');

  const filtered =
    filter === 'All' ? inventions : inventions.filter((i) => i.status === filter);
  const selected: Invention | undefined =
    inventions.find((i) => i.id === selectedId) ?? filtered[0];

  const handleStatus = (nextStatus: InventionStatus) => {
    if (!selected) return;
    updateInventionStatus(
      selected.id,
      nextStatus,
      reviewNote.trim() || `Listing marked as ${nextStatus} by Invendue review.`
    );
    setReviewNote('');
  };

  return (
    <AdminShell title="Invention Approvals">
      <div className="pb-6 border-b border-[#27333A]/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-sans text-[24px] font-semibold text-[#27333A]">
            Invention listing review
          </h1>
          <p className="mt-1 text-[13.5px] text-[#39454B]/80">
            Verify anonymity of public summaries before publishing listings to the company
            marketplace.
          </p>
        </div>

        <div className="flex flex-wrap gap-1 bg-[#FFFFFF] border border-[#27333A]/12 rounded-[8px] p-1">
          {(['All', 'Pending review', 'Published', 'Paused', 'Rejected'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-[6px] text-[12px] font-medium ${
                filter === tab ? 'bg-[#27333A] text-[#F4F2ED]' : 'text-[#39454B] hover:bg-[#F4F2ED]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          {filtered.map((inv) => {
            const clin = clinicians.find((c) => c.id === inv.clinicianId);
            const isSelected = selected?.id === inv.id;
            return (
              <button
                key={inv.id}
                type="button"
                onClick={() => {
                  setSelectedId(inv.id);
                  setReviewNote(inv.adminReviewNotes || '');
                }}
                className={`w-full text-left rounded-[10px] border p-5 transition-all ${
                  isSelected
                    ? 'border-[#27333A] bg-[#FFFFFF] ring-1 ring-[#27333A]'
                    : 'border-[#27333A]/12 bg-[#FFFFFF] hover:border-[#617B86]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <StatusBadge status={inv.status} />
                  <span className="text-[11.5px] text-[#617B86]">
                    Submitted {formatDate(inv.submittedAt)}
                  </span>
                </div>
                <h2 className="mt-2.5 font-sans text-[16px] font-semibold text-[#27333A]">
                  {inv.title}
                </h2>
                <p className="mt-1 text-[12.5px] text-[#617B86]">
                  {inv.category} · Submitted by {clin?.fullName} ({clin?.verificationStatus})
                </p>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5">
          {selected && (
            <div className="rounded-[12px] border border-[#27333A]/14 bg-[#FFFFFF] p-6 space-y-4 sticky top-24">
              <div className="flex items-start justify-between gap-2 pb-4 border-b border-[#27333A]/10">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                    Public Listing Anonymity Check
                  </p>
                  <h2 className="mt-1 font-sans text-[18px] font-semibold text-[#27333A]">
                    {selected.title}
                  </h2>
                </div>
                <StatusBadge status={selected.status} />
              </div>

              <div className="space-y-2.5 text-[13px] text-[#39454B]">
                <p>
                  <strong>Short description:</strong> {selected.shortDescription}
                </p>
                <p>
                  <strong>Clinical problem:</strong> {selected.clinicalProblem}
                </p>
                <p>
                  <strong>Development stage:</strong> {selected.developmentStage}
                </p>
              </div>

              <div className="rounded-[8px] bg-[#F4F2ED] border border-[#27333A]/10 p-3.5 text-[12px] text-[#39454B] flex items-start gap-2.5">
                <Lock className="h-4 w-4 text-[#617B86] mt-0.5 shrink-0" />
                <span>
                  Vault contains{' '}
                  <strong>{files.filter((f) => f.inventionId === selected.id).length}</strong>{' '}
                  private confidential file(s). Admin review inspects public listing text only.
                </span>
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Admin review notes
                </label>
                <textarea
                  rows={2}
                  value={reviewNote}
                  onChange={(e) => setReviewNote(e.target.value)}
                  placeholder="Confirm no identifying clinician/employer names appear in public copy..."
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3 py-2 text-[13px]"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleStatus('Published')}
                  className="btn-primary px-4 py-2 text-[12.5px] flex-1"
                >
                  <Check className="h-3.5 w-3.5" />
                  Approve &amp; publish
                </button>
                <button
                  type="button"
                  onClick={() => handleStatus('Paused')}
                  className="btn-secondary px-3.5 py-2 text-[12.5px]"
                >
                  <EyeOff className="h-3.5 w-3.5" />
                  Pause
                </button>
                <button
                  type="button"
                  onClick={() => handleStatus('Rejected')}
                  className="px-3.5 py-2 rounded-[8px] border border-[#B77D69]/40 text-[#845242] hover:bg-[#B77D69]/10 text-[12.5px] font-medium"
                >
                  Reject
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
};
