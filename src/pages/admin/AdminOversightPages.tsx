import React from 'react';
import { ShieldCheck, Lock, RotateCcw } from 'lucide-react';
import { AdminShell } from './AdminDashboardPage';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useMarketplace } from '../../context/MarketplaceContext';
import { formatDate, formatDateTime } from '../../utils/formatters';

export const AdminCompaniesPage: React.FC = () => {
  const { companies, introRequests } = useMarketplace();
  return (
    <AdminShell title="Registered Companies">
      <div className="pb-6 border-b border-[#27333A]/10">
        <h1 className="font-sans text-[24px] font-semibold text-[#27333A]">
          Medical device companies
        </h1>
        <p className="mt-1 text-[13.5px] text-[#39454B]/80">
          Manufacturers, distributors, and R&amp;D organizations participating in the marketplace.
        </p>
      </div>

      <div className="mt-6 rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#27333A]/10 bg-[#F4F2ED]/65 text-[11px] uppercase tracking-wider text-[#617B86]">
                <th className="py-3.5 px-4 font-semibold">Company</th>
                <th className="py-3.5 px-4 font-semibold">Type &amp; Country</th>
                <th className="py-3.5 px-4 font-semibold">Primary Contact</th>
                <th className="py-3.5 px-4 font-semibold">Requests</th>
                <th className="py-3.5 px-4 font-semibold">Subscription</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27333A]/8">
              {companies.map((c) => {
                const reqs = introRequests.filter((r) => r.companyId === c.id).length;
                return (
                  <tr key={c.id} className="hover:bg-[#F4F2ED]/40">
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#27333A]">{c.name}</p>
                      <p className="text-[11.5px] text-[#617B86]">{c.email}</p>
                    </td>
                    <td className="py-3.5 px-4 text-[#39454B]">
                      {c.companyType} · {c.country}
                    </td>
                    <td className="py-3.5 px-4 text-[#39454B]">
                      {c.contactName}
                      <span className="block text-[11.5px] text-[#617B86]">{c.contactRole}</span>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#27333A]">{reqs}</td>
                    <td className="py-3.5 px-4">
                      <StatusBadge
                        status={
                          c.subscriptionStatus === 'active'
                            ? `Active (${c.subscriptionPlan})`
                            : c.subscriptionStatus
                        }
                      />
                    </td>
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

export const AdminRequestsPage: React.FC = () => {
  const { introRequests, clinicians, companies, inventions } = useMarketplace();
  return (
    <AdminShell title="Introduction Oversight">
      <div className="pb-6 border-b border-[#27333A]/10">
        <h1 className="font-sans text-[24px] font-semibold text-[#27333A]">
          Introduction oversight
        </h1>
        <p className="mt-1 text-[13.5px] text-[#39454B]/80">
          Monitor marketplace introduction workflow statuses across clinicians and companies.
        </p>
      </div>

      <div className="mt-5 rounded-[10px] border border-[#27333A]/12 bg-[#DFE7E8]/45 px-4 py-3 flex items-start gap-2.5 text-[12.5px] text-[#27333A]">
        <Lock className="h-4 w-4 text-[#617B86] mt-0.5 shrink-0" />
        <span>
          <strong>Confidentiality Boundary:</strong> Operations oversight tracks request states
          without exposing an unrestricted confidential file browser to administrative staff.
        </span>
      </div>

      <div className="mt-5 rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#27333A]/10 bg-[#F4F2ED]/65 text-[11px] uppercase tracking-wider text-[#617B86]">
                <th className="py-3.5 px-4 font-semibold">Clinician</th>
                <th className="py-3.5 px-4 font-semibold">Company</th>
                <th className="py-3.5 px-4 font-semibold">Invention</th>
                <th className="py-3.5 px-4 font-semibold">Date</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27333A]/8">
              {introRequests.map((r) => {
                const clin = clinicians.find((c) => c.id === r.clinicianId);
                const comp = companies.find((c) => c.id === r.companyId);
                const inv = inventions.find((i) => i.id === r.inventionId);
                return (
                  <tr key={r.id} className="hover:bg-[#F4F2ED]/40">
                    <td className="py-3.5 px-4 font-medium text-[#27333A]">{clin?.fullName}</td>
                    <td className="py-3.5 px-4 font-medium text-[#27333A]">{comp?.name}</td>
                    <td className="py-3.5 px-4 text-[#39454B]">{inv?.title}</td>
                    <td className="py-3.5 px-4 text-[#617B86] whitespace-nowrap">
                      {formatDateTime(r.createdAt)}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={r.status} />
                    </td>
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

export const AdminAgreementsPage: React.FC = () => {
  const { ndas, clinicians, companies, inventions } = useMarketplace();
  return (
    <AdminShell title="NDA Records">
      <div className="pb-6 border-b border-[#27333A]/10">
        <h1 className="font-sans text-[24px] font-semibold text-[#27333A]">
          Invention-specific NDA records
        </h1>
        <p className="mt-1 text-[13.5px] text-[#39454B]/80">
          Mock administrative registry of invention-specific mutual confidentiality agreements.
        </p>
      </div>

      <div className="mt-6 rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#27333A]/10 bg-[#F4F2ED]/65 text-[11px] uppercase tracking-wider text-[#617B86]">
                <th className="py-3.5 px-4 font-semibold">Invention</th>
                <th className="py-3.5 px-4 font-semibold">Clinician</th>
                <th className="py-3.5 px-4 font-semibold">Company</th>
                <th className="py-3.5 px-4 font-semibold">Signing Status</th>
                <th className="py-3.5 px-4 font-semibold">Signing Dates</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27333A]/8">
              {ndas.map((n) => {
                const inv = inventions.find((i) => i.id === n.inventionId);
                const clin = clinicians.find((c) => c.id === n.clinicianId);
                const comp = companies.find((c) => c.id === n.companyId);
                return (
                  <tr key={n.id} className="hover:bg-[#F4F2ED]/40">
                    <td className="py-3.5 px-4 font-semibold text-[#27333A]">{inv?.title}</td>
                    <td className="py-3.5 px-4 text-[#39454B]">{clin?.fullName}</td>
                    <td className="py-3.5 px-4 text-[#39454B]">{comp?.name}</td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={n.status} />
                    </td>
                    <td className="py-3.5 px-4 text-[12px] text-[#617B86]">
                      Init: {formatDate(n.initiatedAt)}
                      {n.completedAt ? ` · Completed: ${formatDate(n.completedAt)}` : ''}
                    </td>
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

export const AdminSubscriptionsPage: React.FC = () => {
  const { companies } = useMarketplace();
  const activeCount = companies.filter((c) => c.subscriptionStatus === 'active').length;
  return (
    <AdminShell title="Subscriptions">
      <div className="pb-6 border-b border-[#27333A]/10 flex items-end justify-between">
        <div>
          <h1 className="font-sans text-[24px] font-semibold text-[#27333A]">
            Founding company subscriptions
          </h1>
          <p className="mt-1 text-[13.5px] text-[#39454B]/80">
            Simulated billing status across registered medical device companies.
          </p>
        </div>
        <span className="text-[13px] font-semibold text-[#617B86]">{activeCount} active</span>
      </div>

      <div className="mt-6 rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#27333A]/10 bg-[#F4F2ED]/65 text-[11px] uppercase tracking-wider text-[#617B86]">
                <th className="py-3.5 px-4 font-semibold">Company</th>
                <th className="py-3.5 px-4 font-semibold">Plan</th>
                <th className="py-3.5 px-4 font-semibold">Rate</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
                <th className="py-3.5 px-4 font-semibold">Next Renewal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27333A]/8">
              {companies.map((c) => (
                <tr key={c.id} className="hover:bg-[#F4F2ED]/40">
                  <td className="py-3.5 px-4 font-semibold text-[#27333A]">{c.name}</td>
                  <td className="py-3.5 px-4 capitalize text-[#39454B]">
                    {c.subscriptionPlan ? `Founding ${c.subscriptionPlan}` : 'None (Free Browse)'}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[#27333A]">
                    {c.subscriptionPlan === 'annual'
                      ? '$1,000 / yr'
                      : c.subscriptionPlan === 'monthly'
                        ? '$100 / mo'
                        : '$0'}
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={c.subscriptionStatus} />
                  </td>
                  <td className="py-3.5 px-4 text-[#617B86]">{formatDate(c.nextRenewalDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
};

export const AdminActivityPage: React.FC = () => {
  const { activityLogs } = useMarketplace();
  return (
    <AdminShell title="File Activity Audit">
      <div className="pb-6 border-b border-[#27333A]/10">
        <h1 className="font-sans text-[24px] font-semibold text-[#27333A]">
          Platform file activity audit
        </h1>
        <p className="mt-1 text-[13.5px] text-[#39454B]/80">
          Complete immutable-style log of vault uploads, company releases, previews, downloads, and
          revocations.
        </p>
      </div>

      <div className="mt-6 rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#27333A]/10 bg-[#F4F2ED]/65 text-[11px] uppercase tracking-wider text-[#617B86]">
                <th className="py-3.5 px-4 font-semibold">User</th>
                <th className="py-3.5 px-4 font-semibold">Company</th>
                <th className="py-3.5 px-4 font-semibold">Invention</th>
                <th className="py-3.5 px-4 font-semibold">File</th>
                <th className="py-3.5 px-4 font-semibold">Action</th>
                <th className="py-3.5 px-4 font-semibold">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27333A]/8">
              {activityLogs.map((l) => (
                <tr key={l.id} className="hover:bg-[#F4F2ED]/40">
                  <td className="py-3.5 px-4 font-medium text-[#27333A]">{l.actorName}</td>
                  <td className="py-3.5 px-4 text-[#39454B]">{l.companyName}</td>
                  <td className="py-3.5 px-4 text-[#39454B]">{l.inventionTitle}</td>
                  <td className="py-3.5 px-4 font-mono text-[12px] text-[#27333A]">{l.fileName}</td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={l.activity} />
                  </td>
                  <td className="py-3.5 px-4 text-[#617B86] whitespace-nowrap">
                    {formatDateTime(l.timestamp)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
};

export const AdminLegalPage: React.FC = () => {
  const { legalAcceptances } = useMarketplace();
  return (
    <AdminShell title="Legal Acceptances">
      <div className="pb-6 border-b border-[#27333A]/10">
        <h1 className="font-sans text-[24px] font-semibold text-[#27333A]">
          Legal acceptance records
        </h1>
        <p className="mt-1 text-[13.5px] text-[#39454B]/80">
          Mock compliance ledger capturing illustrative terms and privacy acceptances with version
          and timestamp.
        </p>
      </div>

      <div className="mt-6 rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#27333A]/10 bg-[#F4F2ED]/65 text-[11px] uppercase tracking-wider text-[#617B86]">
                <th className="py-3.5 px-4 font-semibold">User</th>
                <th className="py-3.5 px-4 font-semibold">Document Name</th>
                <th className="py-3.5 px-4 font-semibold">Version</th>
                <th className="py-3.5 px-4 font-semibold">Acceptance Timestamp</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27333A]/8">
              {legalAcceptances.map((rec) => (
                <tr key={rec.id} className="hover:bg-[#F4F2ED]/40">
                  <td className="py-3.5 px-4 font-semibold text-[#27333A]">{rec.userName}</td>
                  <td className="py-3.5 px-4 text-[#39454B]">{rec.documentName}</td>
                  <td className="py-3.5 px-4 font-mono text-[12px] text-[#617B86]">
                    {rec.version}
                  </td>
                  <td className="py-3.5 px-4 text-[#39454B] whitespace-nowrap">
                    {formatDateTime(rec.acceptedAt)}
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={rec.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
};

export const AdminSettingsPage: React.FC = () => {
  const { resetDemoData } = useMarketplace();
  return (
    <AdminShell title="Operations Settings">
      <div className="max-w-3xl space-y-6">
        <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-6 sm:p-8 space-y-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-[#617B86] mt-0.5 shrink-0" />
            <div>
              <h1 className="font-sans text-[20px] font-semibold text-[#27333A]">
                Production Architecture &amp; Security Controls
              </h1>
              <p className="mt-2 text-[13.5px] text-[#39454B] leading-relaxed">
                This sales prototype demonstrates the complete Invendue business workflow using
                shared local browser state. The production implementation enforces:
              </p>
              <ul className="mt-3 space-y-1.5 text-[13px] text-[#39454B] list-disc pl-5">
                <li>Server-side authentication &amp; role-based authorization</li>
                <li>Invention-specific, company-isolated NDA &amp; file-release checks</li>
                <li>
                  Private object storage (e.g. Amazon S3) with multipart uploads for large CAD and
                  video files &amp; short-lived signed download URLs
                </li>
                <li>Immutable server-side audit logging and immediate access revocation</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-sans text-[16px] font-semibold text-[#27333A]">
              Reset interactive demonstration data
            </h2>
            <p className="text-[13px] text-[#39454B]/80 mt-0.5">
              Restore all clinicians, companies, inventions, NDAs, file releases, and audit logs to
              their original state.
            </p>
          </div>
          <button
            type="button"
            onClick={resetDemoData}
            className="btn-secondary px-4 py-2.5 text-[13px] shrink-0"
          >
            <RotateCcw className="h-4 w-4" />
            Reset demo data
          </button>
        </div>
      </div>
    </AdminShell>
  );
};
