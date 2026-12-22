import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Check, X, ShieldCheck, ArrowRight } from 'lucide-react';
import { ClinicianShell } from './ClinicianDashboardPage';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useMarketplace } from '../../context/MarketplaceContext';
import { IntroductionRequest } from '../../types/marketplace';
import { formatDateTime } from '../../utils/formatters';

export const ClinicianRequestsPage: React.FC = () => {
  const {
    currentClinician,
    introRequests,
    companies,
    inventions,
    respondToIntroRequest,
  } = useMarketplace();

  const [viewingReq, setViewingReq] = useState<IntroductionRequest | null>(null);
  const [decliningReq, setDecliningReq] = useState<IntroductionRequest | null>(null);
  const [declineReason, setDeclineReason] = useState('');
  const [filter, setFilter] = useState<'All' | 'Pending' | 'Accepted' | 'Declined'>('All');

  const myRequests = introRequests.filter((r) => r.clinicianId === currentClinician.id);
  const filtered = filter === 'All' ? myRequests : myRequests.filter((r) => r.status === filter);

  const handleConfirmDecline = () => {
    if (!decliningReq) return;
    respondToIntroRequest(decliningReq.id, 'Declined', declineReason.trim() || undefined);
    setDecliningReq(null);
    setDeclineReason('');
  };

  return (
    <ClinicianShell title="Introduction Requests">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#27333A]/10">
        <div>
          <h1 className="font-sans text-[24px] font-semibold text-[#27333A]">
            Company introduction requests
          </h1>
          <p className="mt-1 text-[13.5px] text-[#39454B]/80">
            Review verified medical device companies interested in your anonymous invention listings.
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-[#FFFFFF] border border-[#27333A]/12 rounded-[8px] p-1">
          {(['All', 'Pending', 'Accepted', 'Declined'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-[6px] text-[12px] font-medium transition-colors ${
                filter === tab ? 'bg-[#27333A] text-[#F4F2ED]' : 'text-[#39454B] hover:bg-[#F4F2ED]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Security reminder */}
      <div className="mt-5 rounded-[10px] border border-[#617B86]/25 bg-[#DFE7E8]/45 px-4 py-3 flex items-start gap-3 text-[12.5px] text-[#27333A]">
        <ShieldCheck className="h-4 w-4 text-[#617B86] mt-0.5 shrink-0" />
        <span>
          <strong>Your files stay protected:</strong> Accepting an introduction never automatically
          unlocks confidential materials. Both parties must complete the invention-specific NDA, and
          you choose individually which files to release.
        </span>
      </div>

      <div className="mt-6 space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-10 text-center text-[13.5px] text-[#39454B]/80">
            No introduction requests in this category.
          </div>
        ) : (
          filtered.map((req) => {
            const comp = companies.find((c) => c.id === req.companyId);
            const inv = inventions.find((i) => i.id === req.inventionId);

            return (
              <div
                key={req.id}
                className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-6"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-2 text-[15.5px] font-semibold text-[#27333A]">
                        <Building2 className="h-4 w-4 text-[#617B86]" />
                        {comp?.name}
                      </span>
                      <StatusBadge status={req.status} />
                      <span className="text-[12px] text-[#617B86]">{comp?.companyType}</span>
                    </div>

                    <p className="text-[12.5px] text-[#39454B]/75">
                      Regarding: <strong className="text-[#27333A]">{inv?.title}</strong> ·
                      Requested {formatDateTime(req.createdAt)}
                    </p>

                    <blockquote className="mt-2.5 rounded-[8px] bg-[#F4F2ED]/70 border-l-2 border-[#617B86] px-4 py-3 text-[13.5px] text-[#27333A] leading-relaxed">
                      “{req.message}”
                    </blockquote>
                  </div>

                  <div className="flex flex-wrap lg:flex-col items-stretch gap-2 shrink-0 lg:w-48">
                    <button
                      type="button"
                      onClick={() => setViewingReq(req)}
                      className="btn-secondary px-3.5 py-2 text-[12.5px]"
                    >
                      View request
                    </button>
                    {req.status === 'Pending' && (
                      <>
                        <button
                          type="button"
                          onClick={() => respondToIntroRequest(req.id, 'Accepted')}
                          className="btn-primary px-3.5 py-2 text-[12.5px]"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Accept introduction
                        </button>
                        <button
                          type="button"
                          onClick={() => setDecliningReq(req)}
                          className="px-3.5 py-2 rounded-[8px] border border-[#B77D69]/40 text-[#845242] hover:bg-[#B77D69]/10 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5"
                        >
                          <X className="h-3.5 w-3.5" />
                          Decline introduction
                        </button>
                      </>
                    )}
                    {req.status === 'Accepted' && (
                      <Link
                        to="/clinician/agreements"
                        className="btn-primary px-3.5 py-2 text-[12.5px]"
                      >
                        Proceed to NDA
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* View Request Modal */}
      {viewingReq && (
        <div
          className="fixed inset-0 z-[80] bg-[#27333A]/55 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          {(() => {
            const comp = companies.find((c) => c.id === viewingReq.companyId);
            const inv = inventions.find((i) => i.id === viewingReq.inventionId);
            return (
              <div className="bg-[#FFFFFF] rounded-[12px] border border-[#27333A]/15 max-w-xl w-full p-6 shadow-2xl">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#27333A]/10">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                      Company Profile &amp; Request Details
                    </p>
                    <h2 className="mt-1 font-sans text-[19px] font-semibold text-[#27333A]">
                      {comp?.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setViewingReq(null)}
                    className="p-1.5 rounded text-[#39454B]/70 hover:text-[#27333A]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 space-y-3 text-[13px] text-[#39454B]">
                  <p>
                    <strong>Industry &amp; Type:</strong> {comp?.companyType} · {comp?.country}
                  </p>
                  <p>
                    <strong>Primary Contact:</strong> {comp?.contactName} ({comp?.contactRole})
                  </p>
                  <p>
                    <strong>Company Overview:</strong> {comp?.description}
                  </p>
                  <p>
                    <strong>Invention Requested:</strong> {inv?.title}
                  </p>
                  <div className="rounded-[8px] bg-[#F4F2ED] p-3.5 text-[#27333A]">
                    <p className="text-[11px] uppercase tracking-wider text-[#617B86] font-semibold mb-1">
                      Introduction Message
                    </p>
                    <p>{viewingReq.message}</p>
                  </div>
                </div>

                <div className="mt-6 flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setViewingReq(null)}
                    className="btn-secondary px-4 py-2 text-[13px]"
                  >
                    Close
                  </button>
                  {viewingReq.status === 'Pending' && (
                    <button
                      type="button"
                      onClick={() => {
                        respondToIntroRequest(viewingReq.id, 'Accepted');
                        setViewingReq(null);
                      }}
                      className="btn-primary px-5 py-2 text-[13px]"
                    >
                      Accept introduction
                    </button>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* Decline Confirmation Dialog */}
      {decliningReq && (
        <div
          className="fixed inset-0 z-[80] bg-[#27333A]/55 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#FFFFFF] rounded-[12px] border border-[#27333A]/15 max-w-md w-full p-6 shadow-2xl">
            <h3 className="font-sans text-[17px] font-semibold text-[#27333A]">
              Decline this introduction request?
            </h3>
            <p className="mt-2 text-[13px] text-[#39454B] leading-relaxed">
              Your identity will remain confidential, no NDA will be initiated, and the company will
              not be charged for a declined request.
            </p>
            <div className="mt-4">
              <label className="block text-[12px] font-medium text-[#27333A] mb-1">
                Optional private note (not required)
              </label>
              <textarea
                rows={2}
                value={declineReason}
                onChange={(e) => setDeclineReason(e.target.value)}
                placeholder="e.g. Seeking a strategic manufacturing partner in a different region"
                className="w-full rounded-[8px] border border-[#27333A]/20 px-3 py-2 text-[13px]"
              />
            </div>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDecliningReq(null)}
                className="btn-secondary px-4 py-2 text-[13px]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDecline}
                className="px-4 py-2 rounded-[8px] bg-[#27333A] text-[#F4F2ED] text-[13px] font-medium hover:bg-[#39454B]"
              >
                Confirm decline
              </button>
            </div>
          </div>
        </div>
      )}
    </ClinicianShell>
  );
};
