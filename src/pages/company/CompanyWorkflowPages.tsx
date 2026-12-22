import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  FileSignature,
  CheckCircle2,
  Clock,
  FolderLock,
  Building2,
  Globe,
} from 'lucide-react';
import { CompanyShell } from './CompanyDashboardPage';
import { StatusBadge } from '../../components/common/StatusBadge';
import { NdaSigningModal } from '../../components/modals/NdaSigningModal';
import { useMarketplace } from '../../context/MarketplaceContext';
import { formatDate, formatDateTime } from '../../utils/formatters';

export const CompanyRequestsPage: React.FC = () => {
  const { currentCompany, introRequests, inventions } = useMarketplace();
  const myReqs = introRequests.filter((r) => r.companyId === currentCompany.id);

  return (
    <CompanyShell title="Introduction Requests">
      <div className="pb-6 border-b border-[#27333A]/10 flex items-end justify-between gap-4">
        <div>
          <h1 className="font-sans text-[24px] font-semibold text-[#27333A]">
            Introduction requests
          </h1>
          <p className="mt-1 text-[13.5px] text-[#39454B]/80">
            Track submitted inquiries and next workflow steps for each invention.
          </p>
        </div>
        <Link to="/company/marketplace" className="btn-primary px-4 py-2 text-[13px]">
          Discover more
        </Link>
      </div>

      <div className="mt-6 space-y-4">
        {myReqs.length === 0 ? (
          <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-10 text-center text-[13.5px] text-[#39454B]">
            No introduction requests submitted yet.
          </div>
        ) : (
          myReqs.map((req) => {
            const inv = inventions.find((i) => i.id === req.inventionId);
            return (
              <div
                key={req.id}
                className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      to={`/company/marketplace/${req.inventionId}`}
                      className="text-[17px] font-semibold text-[#27333A] hover:text-[#617B86]"
                    >
                      {inv?.title}
                    </Link>
                    <StatusBadge status={req.status} />
                  </div>
                  <p className="text-[12.5px] text-[#617B86]">
                    {inv?.category} · Requested {formatDateTime(req.createdAt)}
                  </p>
                  <p className="text-[13.5px] text-[#39454B] max-w-3xl">“{req.message}”</p>
                </div>

                <div className="shrink-0">
                  {req.status === 'Accepted' ? (
                    currentCompany.subscriptionStatus === 'active' ? (
                      <Link
                        to="/company/agreements"
                        className="btn-primary px-4 py-2 text-[12.5px]"
                      >
                        Proceed to NDA
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <Link
                        to="/company/subscription"
                        className="btn-primary px-4 py-2 text-[12.5px]"
                      >
                        Activate subscription
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )
                  ) : (
                    <Link
                      to={`/company/marketplace/${req.inventionId}`}
                      className="btn-secondary px-4 py-2 text-[12.5px]"
                    >
                      View listing
                    </Link>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </CompanyShell>
  );
};

export const CompanyConnectionsPage: React.FC = () => {
  const {
    currentCompany,
    introRequests,
    inventions,
    clinicians,
    ndas,
    getCompanyReleasedFiles,
  } = useMarketplace();

  const accepted = introRequests.filter(
    (r) => r.companyId === currentCompany.id && r.status === 'Accepted'
  );

  return (
    <CompanyShell title="Active Connections">
      <div className="pb-6 border-b border-[#27333A]/10">
        <h1 className="font-sans text-[24px] font-semibold text-[#27333A]">Active connections</h1>
        <p className="mt-1 text-[13.5px] text-[#39454B]/80">
          Inventions where the clinician accepted your introduction request.
        </p>
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-5">
        {accepted.map((req) => {
          const inv = inventions.find((i) => i.id === req.inventionId);
          const clin = clinicians.find((c) => c.id === req.clinicianId);
          const nda = ndas.find(
            (n) => n.inventionId === req.inventionId && n.companyId === currentCompany.id
          );
          const releasedCount = getCompanyReleasedFiles(currentCompany.id, req.inventionId).length;
          const canSeeIdentity = currentCompany.subscriptionStatus === 'active';

          return (
            <div
              key={req.id}
              className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11.5px] uppercase tracking-wider text-[#617B86] font-semibold">
                    {inv?.specialty}
                  </span>
                  <StatusBadge status={`NDA: ${nda?.status ?? 'Pending'}`} />
                </div>
                <h2 className="mt-2 font-sans text-[19px] font-semibold text-[#27333A]">
                  {inv?.title}
                </h2>
                <p className="mt-2 text-[13px] text-[#39454B]">
                  <strong>Clinician Inventor:</strong>{' '}
                  {canSeeIdentity
                    ? `${clin?.fullName} (${clin?.role} · ${clin?.specialty})`
                    : 'Identity disclosed after founding subscription activation'}
                </p>
                <p className="mt-1 text-[12.5px] text-[#617B86]">
                  Released files: <strong>{releasedCount}</strong>
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-4 border-t border-[#27333A]/10">
                <Link to="/company/agreements" className="btn-secondary px-3.5 py-2 text-[12.5px]">
                  <FileSignature className="h-3.5 w-3.5" />
                  NDA
                </Link>
                <Link to="/company/files" className="btn-primary px-3.5 py-2 text-[12.5px]">
                  <FolderLock className="h-3.5 w-3.5" />
                  Authorized files ({releasedCount})
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </CompanyShell>
  );
};

export const CompanyAgreementsPage: React.FC = () => {
  const { currentCompany, ndas, inventions } = useMarketplace();
  const [selectedNdaId, setSelectedNdaId] = useState<string | null>(null);

  const myNdas = ndas.filter((n) => n.companyId === currentCompany.id);
  const selectedNda = myNdas.find((n) => n.id === selectedNdaId) ?? null;

  return (
    <CompanyShell title="NDA Agreements">
      <div className="pb-6 border-b border-[#27333A]/10">
        <h1 className="font-sans text-[24px] font-semibold text-[#27333A]">
          Invention-specific NDA agreements
        </h1>
        <p className="mt-1 text-[13.5px] text-[#39454B]/80">
          Complete mutual NDAs associated with your accepted introductions before clinicians can
          release confidential materials.
        </p>
      </div>

      <div className="mt-6 space-y-4">
        {myNdas.length === 0 ? (
          <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-10 text-center text-[13.5px] text-[#39454B]">
            No NDA agreements initiated yet.
          </div>
        ) : (
          myNdas.map((nda) => {
            const inv = inventions.find((i) => i.id === nda.inventionId);
            const subLocked =
              nda.status === 'Not initiated' && currentCompany.subscriptionStatus !== 'active';

            return (
              <div
                key={nda.id}
                className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-sans text-[17px] font-semibold text-[#27333A]">
                      {inv?.title}
                    </h2>
                    <StatusBadge status={nda.status} />
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-[12.5px] text-[#39454B]">
                    <span className="inline-flex items-center gap-1.5">
                      {nda.clinicianSigned ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#617B86]" />
                      ) : (
                        <Clock className="h-3.5 w-3.5 text-[#B77D69]" />
                      )}
                      Clinician: {nda.clinicianSigned ? 'Signed' : 'Pending'}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      {nda.companySigned ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#617B86]" />
                      ) : (
                        <Clock className="h-3.5 w-3.5 text-[#B77D69]" />
                      )}
                      {currentCompany.name}: {nda.companySigned ? 'Signed' : 'Pending'}
                    </span>
                    <span className="text-[#617B86]">Initiated {formatDate(nda.initiatedAt)}</span>
                  </div>
                </div>

                <div>
                  {subLocked ? (
                    <Link
                      to="/company/subscription"
                      className="btn-primary px-4 py-2 text-[12.5px]"
                    >
                      Activate subscription to unlock NDA
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedNdaId(nda.id)}
                      className={
                        !nda.companySigned
                          ? 'btn-primary px-4 py-2 text-[12.5px]'
                          : 'btn-secondary px-4 py-2 text-[12.5px]'
                      }
                    >
                      <FileSignature className="h-3.5 w-3.5" />
                      {!nda.companySigned ? 'Review & sign NDA' : 'View completed NDA'}
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {selectedNda && (
        <NdaSigningModal
          nda={selectedNda}
          viewerSide="company"
          onClose={() => setSelectedNdaId(null)}
        />
      )}
    </CompanyShell>
  );
};

export const CompanyProfilePage: React.FC = () => {
  const { currentCompany } = useMarketplace();
  return (
    <CompanyShell title="Company Profile">
      <div className="max-w-3xl rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#27333A]/10">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-[10px] bg-[#27333A] text-[#F4F2ED] text-[18px] font-semibold flex items-center justify-center">
              {currentCompany.initials}
            </div>
            <div>
              <h1 className="font-sans text-[22px] font-semibold text-[#27333A]">
                {currentCompany.name}
              </h1>
              <p className="text-[13px] text-[#617B86] flex items-center gap-2 mt-0.5">
                <Building2 className="h-3.5 w-3.5" />
                {currentCompany.companyType} · <Globe className="h-3.5 w-3.5" />{' '}
                {currentCompany.country}
              </p>
            </div>
          </div>
          <StatusBadge
            status={currentCompany.subscriptionStatus === 'active' ? 'Member Active' : 'Free Browse'}
          />
        </div>

        <p className="text-[14px] text-[#39454B] leading-relaxed">{currentCompany.description}</p>

        <dl className="grid sm:grid-cols-2 gap-5 text-[13.5px]">
          <div>
            <dt className="text-[#617B86] text-[12px]">Primary Contact</dt>
            <dd className="font-semibold text-[#27333A] mt-0.5">
              {currentCompany.contactName} ({currentCompany.contactRole})
            </dd>
          </div>
          <div>
            <dt className="text-[#617B86] text-[12px]">Business Email</dt>
            <dd className="font-semibold text-[#27333A] mt-0.5">{currentCompany.email}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[#617B86] text-[12px] mb-2">Focus Categories</dt>
            <dd className="flex flex-wrap gap-2">
              {currentCompany.categories.map((cat) => (
                <span
                  key={cat}
                  className="px-3 py-1 rounded-md border border-[#27333A]/12 bg-[#F4F2ED] text-[12px] text-[#27333A]"
                >
                  {cat}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </CompanyShell>
  );
};
