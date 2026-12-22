import React, { useMemo, useState } from 'react';
import { Download, X } from 'lucide-react';
import { ClinicianShell } from './ClinicianDashboardPage';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ActivityLogEntry } from '../../types/marketplace';
import { formatDateTime, downloadTextFile } from '../../utils/formatters';

export const ClinicianActivityPage: React.FC = () => {
  const { currentClinician, inventions, activityLogs, companies, pushToast } = useMarketplace();

  const [activityFilter, setActivityFilter] = useState<'All' | 'Views' | 'Downloads' | 'Access'>('All');
  const [companyFilter, setCompanyFilter] = useState<string>('All');
  const [selectedEntry, setSelectedEntry] = useState<ActivityLogEntry | null>(null);

  const myInventionIds = useMemo(
    () => new Set(inventions.filter((i) => i.clinicianId === currentClinician.id).map((i) => i.id)),
    [inventions, currentClinician.id]
  );

  const filteredLogs = useMemo(() => {
    return activityLogs.filter((log) => {
      if (!myInventionIds.has(log.inventionId)) return false;
      if (companyFilter !== 'All' && log.companyName !== companyFilter) return false;
      if (activityFilter === 'Views' && log.activity !== 'File viewed') return false;
      if (activityFilter === 'Downloads' && log.activity !== 'File downloaded') return false;
      if (
        activityFilter === 'Access' &&
        !['File access granted', 'Access updated', 'Access revoked', 'NDA completed'].includes(
          log.activity
        )
      ) {
        return false;
      }
      return true;
    });
  }, [activityLogs, myInventionIds, activityFilter, companyFilter]);

  const handleExportCsv = () => {
    const header = ['Timestamp', 'Company', 'Invention', 'File', 'Activity', 'User', 'Details'];
    const rows = filteredLogs.map((l) => [
      l.timestamp,
      l.companyName,
      l.inventionTitle,
      l.fileName,
      l.activity,
      l.actorName,
      `"${l.details.replace(/"/g, '""')}"`,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    downloadTextFile('invendue-clinician-access-activity.csv', csv);
    pushToast('CSV exported', `Exported ${filteredLogs.length} audit log records.`);
  };

  return (
    <ClinicianShell title="Access Activity">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#27333A]/10">
        <div>
          <h1 className="font-sans text-[24px] font-semibold text-[#27333A]">
            Confidential access activity log
          </h1>
          <p className="mt-1 text-[13.5px] text-[#39454B]/80">
            Chronological record of every file upload, release, preview, download, and revocation.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          className="btn-secondary px-4 py-2 text-[13px] shrink-0"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 bg-[#FFFFFF] border border-[#27333A]/12 rounded-[8px] p-1">
          {[
            { key: 'All' as const, label: 'All activity' },
            { key: 'Views' as const, label: 'Views' },
            { key: 'Downloads' as const, label: 'Downloads' },
            { key: 'Access' as const, label: 'Access changes' },
          ].map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setActivityFilter(f.key)}
              className={`px-3 py-1.5 rounded-[6px] text-[12px] font-medium transition-colors ${
                activityFilter === f.key
                  ? 'bg-[#27333A] text-[#F4F2ED]'
                  : 'text-[#39454B] hover:bg-[#F4F2ED]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <select
          value={companyFilter}
          onChange={(e) => setCompanyFilter(e.target.value)}
          aria-label="Filter by company"
          className="rounded-[8px] border border-[#27333A]/15 bg-[#FFFFFF] px-3.5 py-2 text-[12.5px] text-[#27333A]"
        >
          <option value="All">All companies &amp; vault events</option>
          {companies.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
          <option value="Vault Upload">Vault Upload</option>
        </select>
      </div>

      {/* Audit Table */}
      <div className="mt-5 rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#27333A]/10 bg-[#F4F2ED]/65 text-[11px] uppercase tracking-wider text-[#617B86]">
                <th className="py-3.5 px-4 font-semibold">Date &amp; time</th>
                <th className="py-3.5 px-4 font-semibold">Company</th>
                <th className="py-3.5 px-4 font-semibold">Invention</th>
                <th className="py-3.5 px-4 font-semibold">File</th>
                <th className="py-3.5 px-4 font-semibold">Activity</th>
                <th className="py-3.5 px-4 font-semibold">User</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27333A]/8">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-[#39454B]/70">
                    No activity entries match your filters.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr
                    key={log.id}
                    onClick={() => setSelectedEntry(log)}
                    className="hover:bg-[#F4F2ED]/50 cursor-pointer transition-colors"
                  >
                    <td className="py-3.5 px-4 text-[#39454B]/80 whitespace-nowrap">
                      {formatDateTime(log.timestamp)}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#27333A]">{log.companyName}</td>
                    <td className="py-3.5 px-4 text-[#39454B]">{log.inventionTitle}</td>
                    <td className="py-3.5 px-4 font-mono text-[12px] text-[#27333A]">
                      {log.fileName}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={log.activity} />
                    </td>
                    <td className="py-3.5 px-4 text-[#39454B]">{log.actorName}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Entry Detail Modal */}
      {selectedEntry && (
        <div
          className="fixed inset-0 z-[80] bg-[#27333A]/55 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#FFFFFF] rounded-[12px] border border-[#27333A]/15 max-w-lg w-full p-6 shadow-2xl">
            <div className="flex items-start justify-between pb-4 border-b border-[#27333A]/10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                  Audit Entry · {selectedEntry.id}
                </p>
                <h3 className="mt-1 font-sans text-[17px] font-semibold text-[#27333A]">
                  {selectedEntry.activity}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEntry(null)}
                className="p-1 text-[#39454B]/70 hover:text-[#27333A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-4 space-y-2.5 text-[13px]">
              <div className="flex justify-between">
                <dt className="text-[#617B86]">Timestamp</dt>
                <dd className="font-medium text-[#27333A]">
                  {formatDateTime(selectedEntry.timestamp)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#617B86]">Invention</dt>
                <dd className="font-medium text-[#27333A]">{selectedEntry.inventionTitle}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#617B86]">File / Artifact</dt>
                <dd className="font-mono text-[#27333A]">{selectedEntry.fileName}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#617B86]">Company / Scope</dt>
                <dd className="font-medium text-[#27333A]">{selectedEntry.companyName}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#617B86]">Actor</dt>
                <dd className="font-medium text-[#27333A]">{selectedEntry.actorName}</dd>
              </div>
              <div className="pt-2 border-t border-[#27333A]/10">
                <dt className="text-[#617B86] mb-1">Details</dt>
                <dd className="text-[#39454B] leading-relaxed">{selectedEntry.details}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </ClinicianShell>
  );
};
