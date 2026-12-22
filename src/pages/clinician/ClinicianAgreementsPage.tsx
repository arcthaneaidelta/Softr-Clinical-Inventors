import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileSignature, CheckCircle2, Clock, Lock } from 'lucide-react';
import { ClinicianShell } from './ClinicianDashboardPage';
import { StatusBadge } from '../../components/common/StatusBadge';
import { NdaSigningModal } from '../../components/modals/NdaSigningModal';
import { useMarketplace } from '../../context/MarketplaceContext';
import { formatDate } from '../../utils/formatters';

export const ClinicianAgreementsPage: React.FC = () => {
  const { currentClinician, ndas, companies, inventions } = useMarketplace();
  const [selectedNdaId, setSelectedNdaId] = useState<string | null>(null);

  const myNdas = ndas.filter((n) => n.clinicianId === currentClinician.id);
  const selectedNda = myNdas.find((n) => n.id === selectedNdaId) ?? null;

  return (
    <ClinicianShell title="NDA Agreements">
      <div className="pb-6 border-b border-[#27333A]/10">
        <h1 className="font-sans text-[24px] font-semibold text-[#27333A]">
          Invention-specific NDA agreements
        </h1>
        <p className="mt-1 text-[13.5px] text-[#39454B]/80">
          Every NDA is bound to one specific invention and one specific company. Both signatures are
          required before confidential files can be released.
        </p>
      </div>

      <div className="mt-6 rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#27333A]/10 bg-[#F4F2ED]/65 text-[11px] uppercase tracking-wider text-[#617B86]">
                <th className="py-3.5 px-5 font-semibold">Company</th>
                <th className="py-3.5 px-5 font-semibold">Invention</th>
                <th className="py-3.5 px-5 font-semibold">Status</th>
                <th className="py-3.5 px-5 font-semibold">Clinician Sig</th>
                <th className="py-3.5 px-5 font-semibold">Company Sig</th>
                <th className="py-3.5 px-5 font-semibold">Initiated / Completed</th>
                <th className="py-3.5 px-5 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27333A]/8">
              {myNdas.map((nda) => {
                const comp = companies.find((c) => c.id === nda.companyId);
                const inv = inventions.find((i) => i.id === nda.inventionId);
                return (
                  <tr key={nda.id} className="hover:bg-[#F4F2ED]/40 transition-colors">
                    <td className="py-4 px-5 font-semibold text-[#27333A]">{comp?.name}</td>
                    <td className="py-4 px-5 text-[#39454B]">{inv?.title}</td>
                    <td className="py-4 px-5">
                      <StatusBadge status={nda.status} />
                    </td>
                    <td className="py-4 px-5">
                      {nda.clinicianSigned ? (
                        <span className="inline-flex items-center gap-1.5 text-[#27333A]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#617B86]" />
                          Signed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[#845242]">
                          <Clock className="h-3.5 w-3.5 text-[#B77D69]" />
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-5">
                      {nda.companySigned ? (
                        <span className="inline-flex items-center gap-1.5 text-[#27333A]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#617B86]" />
                          Signed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[#845242]">
                          <Clock className="h-3.5 w-3.5 text-[#B77D69]" />
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-5 text-[#39454B]/75 whitespace-nowrap">
                      {formatDate(nda.initiatedAt)}
                      {nda.completedAt ? ` · Done ${formatDate(nda.completedAt)}` : ''}
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedNdaId(nda.id)}
                          className={
                            !nda.clinicianSigned
                              ? 'btn-primary px-3.5 py-1.5 text-[12px]'
                              : 'btn-secondary px-3.5 py-1.5 text-[12px]'
                          }
                        >
                          <FileSignature className="h-3.5 w-3.5" />
                          {!nda.clinicianSigned ? 'Sign NDA' : 'View NDA'}
                        </button>
                        {nda.status === 'Fully signed' && (
                          <Link
                            to="/clinician/vault"
                            className="p-1.5 rounded-[7px] border border-[#27333A]/15 text-[#617B86] hover:text-[#27333A]"
                            title="Go to Confidential Vault"
                          >
                            <Lock className="h-3.5 w-3.5" />
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {selectedNda && (
        <NdaSigningModal
          nda={selectedNda}
          viewerSide="clinician"
          onClose={() => setSelectedNdaId(null)}
        />
      )}
    </ClinicianShell>
  );
};
