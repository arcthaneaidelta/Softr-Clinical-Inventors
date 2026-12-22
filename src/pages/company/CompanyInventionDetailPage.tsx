import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  EyeOff,
  Lock,
  Send,
  CheckCircle2,
  X,
  FolderLock,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { CompanyShell } from './CompanyDashboardPage';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useMarketplace } from '../../context/MarketplaceContext';
import { formatDate, formatDateTime } from '../../utils/formatters';

export const CompanyInventionDetailPage: React.FC = () => {
  const { id } = useParams();
  const {
    inventions,
    currentCompany,
    toggleSaveInvention,
    requestIntroduction,
    getIntroForPair,
    getNdaForPair,
    getCompanyReleasedFiles,
  } = useMarketplace();

  const invention = inventions.find((i) => i.id === id) ?? inventions[0];
  const isSaved = currentCompany.savedInventionIds.includes(invention.id);
  const existingIntro = getIntroForPair(invention.id, currentCompany.id);
  const existingNda = getNdaForPair(invention.id, currentCompany.id);
  const releasedFiles = getCompanyReleasedFiles(currentCompany.id, invention.id);

  const [modalOpen, setModalOpen] = useState(false);
  const [message, setMessage] = useState(
    `We are interested in learning more about your ${invention.title.toLowerCase()} and would like to explore potential collaboration within our product portfolio.`
  );
  const [confirmed, setConfirmed] = useState(false);

  const handleSendRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !confirmed) return;
    requestIntroduction(invention.id, currentCompany.id, message.trim());
    setModalOpen(false);
  };

  return (
    <CompanyShell title={invention.title}>
      <div className="mb-5">
        <Link
          to="/company/marketplace"
          className="inline-flex items-center gap-1.5 text-[13px] text-[#617B86] hover:text-[#27333A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to marketplace
        </Link>
      </div>

      {/* Top Confidentiality Notice */}
      <div className="rounded-[10px] border border-[#27333A]/15 bg-[#27333A] text-[#F4F2ED] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2.5 text-[12.5px]">
          <EyeOff className="h-4 w-4 text-[#8FAAB5] shrink-0" />
          <span>
            <strong className="tracking-[0.1em] uppercase text-[11px] text-[#8FAAB5] mr-2">
              CONFIDENTIAL INVENTOR IDENTITY
            </strong>
            The identity remains undisclosed. Inventor is a verified practicing clinician.
          </span>
        </div>
        <span className="text-[11.5px] text-[#DFE7E8]/70">
          Listed {formatDate(invention.publishedAt || invention.submittedAt)}
        </span>
      </div>

      {/* Main Opportunity Dossier Grid */}
      <div className="grid lg:grid-cols-12 gap-7 items-start">
        {/* Left Dossier Narrative */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11.5px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                  {invention.specialty}
                </span>
                <span className="text-[#27333A]/25">·</span>
                <span className="text-[12.5px] text-[#39454B]">{invention.category}</span>
              </div>
              <StatusBadge status={invention.developmentStage} size="md" />
            </div>

            <h1 className="mt-3 font-serif text-[32px] sm:text-[38px] leading-[1.12] text-[#27333A]">
              {invention.title}
            </h1>
            <p className="mt-4 text-[15px] text-[#39454B] leading-relaxed">
              {invention.publicDescription}
            </p>

            {invention.coverImage && (
              <div className="mt-6 rounded-[10px] overflow-hidden border border-[#27333A]/10 bg-[#E6E0D6]">
                <img
                  src={invention.coverImage}
                  alt="Non-confidential concept visual"
                  className="w-full max-h-[340px] object-cover"
                />
                <p className="px-4 py-2 text-[11.5px] text-[#617B86] bg-[#F4F2ED]/80">
                  Illustrative non-confidential image · Proprietary CAD &amp; drawings remain in the
                  clinician’s confidential vault.
                </p>
              </div>
            )}

            <div className="mt-8 space-y-6 divide-y divide-[#27333A]/10">
              <section className="pt-2">
                <h2 className="font-sans text-[15px] font-semibold text-[#27333A]">
                  Clinical problem
                </h2>
                <p className="mt-2 text-[14px] text-[#39454B] leading-relaxed">
                  {invention.clinicalProblem}
                </p>
              </section>

              <section className="pt-6">
                <h2 className="font-sans text-[15px] font-semibold text-[#27333A]">
                  Proposed solution
                </h2>
                <p className="mt-2 text-[14px] text-[#39454B] leading-relaxed">
                  {invention.howItWorks}
                </p>
              </section>

              <section className="pt-6">
                <h2 className="font-sans text-[15px] font-semibold text-[#27333A]">
                  Intended clinical application
                </h2>
                <p className="mt-2 text-[14px] text-[#39454B] leading-relaxed">
                  {invention.intendedUse}
                </p>
              </section>

              <section className="pt-6">
                <h2 className="font-sans text-[15px] font-semibold text-[#27333A]">
                  Potential benefits &amp; industry relevance
                </h2>
                <ul className="mt-2.5 space-y-2 text-[14px] text-[#39454B]">
                  {invention.potentialBenefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#617B86] mt-0.5 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3.5 text-[13.5px] text-[#617B86] bg-[#F4F2ED]/70 rounded-[8px] px-4 py-3">
                  <strong>Commercialization relevance:</strong> {invention.industryRelevance}
                </p>
              </section>

              <section className="pt-6">
                <h2 className="font-sans text-[14px] font-semibold text-[#27333A] mb-2.5">
                  Keywords
                </h2>
                <div className="flex flex-wrap gap-2">
                  {invention.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-3 py-1 rounded-md border border-[#27333A]/12 bg-[#F4F2ED] text-[12px] text-[#39454B]"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {/* Visually Distinct Locked Confidential Materials Section (PRD 7.4) */}
          <div className="rounded-[12px] border border-[#27333A]/20 bg-[#E6E0D6]/55 p-6 sm:p-7">
            <div className="flex items-start gap-3.5">
              <div className="h-10 w-10 rounded-[9px] bg-[#27333A] text-[#F4F2ED] flex items-center justify-center shrink-0">
                {releasedFiles.length > 0 ? (
                  <FolderLock className="h-5 w-5" />
                ) : (
                  <Lock className="h-5 w-5" />
                )}
              </div>
              <div className="flex-1">
                <h2 className="font-sans text-[17px] font-semibold text-[#27333A]">
                  Confidential technical materials
                </h2>
                {releasedFiles.length > 0 ? (
                  <>
                    <p className="mt-1.5 text-[13.5px] text-[#39454B] leading-relaxed">
                      The clinician has released <strong>{releasedFiles.length}</strong> authorized
                      file{releasedFiles.length > 1 ? 's' : ''} to{' '}
                      <strong>{currentCompany.name}</strong> under your signed NDA.
                    </p>
                    <Link
                      to="/company/files"
                      className="mt-4 btn-primary px-4 py-2 text-[13px]"
                    >
                      Open Authorized Files
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </>
                ) : (
                  <>
                    <p className="mt-1.5 text-[13.5px] text-[#39454B] leading-relaxed">
                      The clinician has not released any confidential files to your company.
                    </p>
                    <p className="mt-1 text-[12.5px] text-[#39454B]/80 leading-relaxed">
                      After an accepted introduction and completed NDA, authorized files may become
                      available if the clinician chooses to release them.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Action Sidebar */}
        <div className="lg:col-span-4 space-y-4 sticky top-24">
          <div className="rounded-[12px] border border-[#27333A]/14 bg-[#FFFFFF] p-6 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#617B86] font-semibold">
              INTRODUCTION WORKFLOW
            </p>

            {!existingIntro ? (
              <>
                <h2 className="font-sans text-[18px] font-semibold text-[#27333A]">
                  Interested in this invention?
                </h2>
                <p className="text-[13px] text-[#39454B]/85 leading-relaxed">
                  Requesting an introduction is free. Your founding subscription is only required
                  if the clinician accepts your request.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="btn-primary w-full py-3 text-[13.5px]"
                >
                  <Send className="h-4 w-4" />
                  Request an introduction
                </button>
              </>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-[#27333A]">Request status</span>
                  <StatusBadge status={existingIntro.status} size="md" />
                </div>

                {/* Request Timeline */}
                <ol className="space-y-3 text-[12.5px] border-l border-[#27333A]/15 pl-4 ml-1">
                  <li>
                    <p className="font-semibold text-[#27333A]">1. Request submitted</p>
                    <p className="text-[#617B86] text-[11.5px]">
                      {formatDateTime(existingIntro.createdAt)}
                    </p>
                  </li>
                  <li>
                    <p className="font-semibold text-[#27333A]">
                      2. Clinician review: {existingIntro.status}
                    </p>
                    <p className="text-[#39454B]/75 text-[11.5px]">
                      {existingIntro.status === 'Pending'
                        ? 'Switch to Dr. Morgan in Demo Mode to accept or decline.'
                        : formatDateTime(existingIntro.respondedAt)}
                    </p>
                  </li>
                  {existingIntro.status === 'Accepted' && (
                    <>
                      <li>
                        <p className="font-semibold text-[#27333A]">
                          3. Subscription:{' '}
                          {currentCompany.subscriptionStatus === 'active'
                            ? 'Active'
                            : 'Activation needed'}
                        </p>
                        {currentCompany.subscriptionStatus !== 'active' && (
                          <Link
                            to="/company/subscription"
                            className="text-[#B77D69] underline text-[12px] font-medium"
                          >
                            Activate founding subscription →
                          </Link>
                        )}
                      </li>
                      <li>
                        <p className="font-semibold text-[#27333A]">
                          4. Invention NDA: {existingNda?.status ?? 'Pending'}
                        </p>
                        <Link
                          to="/company/agreements"
                          className="text-[#617B86] underline text-[12px]"
                        >
                          Open NDA agreements →
                        </Link>
                      </li>
                    </>
                  )}
                </ol>
              </div>
            )}

            <button
              type="button"
              onClick={() => toggleSaveInvention(currentCompany.id, invention.id)}
              className="btn-secondary w-full py-2.5 text-[13px]"
            >
              <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current text-[#B77D69]' : ''}`} />
              {isSaved ? 'Saved to shortlist' : 'Save invention'}
            </button>
          </div>

          <div className="rounded-[10px] border border-[#27333A]/10 bg-[#FFFFFF] p-5 text-[12.5px] space-y-2 text-[#39454B]">
            <p className="font-semibold text-[#27333A] flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#617B86]" />
              Development Snapshot
            </p>
            <p>
              <strong>Stage:</strong> {invention.developmentStage}
            </p>
            <p>
              <strong>Prototypes:</strong> {invention.existingPrototypes}
            </p>
          </div>
        </div>
      </div>

      {/* Introduction Request Modal (PRD 7.5) */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[80] bg-[#27333A]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="intro-modal-title"
        >
          <form
            onSubmit={handleSendRequest}
            className="bg-[#FFFFFF] rounded-[12px] border border-[#27333A]/15 max-w-lg w-full p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between pb-4 border-b border-[#27333A]/10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                  Introduction Request
                </p>
                <h2 id="intro-modal-title" className="mt-1 font-sans text-[18px] font-semibold text-[#27333A]">
                  {invention.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded text-[#39454B]/65 hover:text-[#27333A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="rounded-[8px] bg-[#F4F2ED] px-4 py-3 text-[12.5px]">
                <span className="text-[#617B86] block text-[11px] uppercase tracking-wider font-semibold">
                  Submitting as
                </span>
                <span className="font-semibold text-[#27333A]">{currentCompany.name}</span> ·{' '}
                <span className="text-[#39454B]">{currentCompany.contactName}</span>
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Message to the clinician inventor *
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[13.5px] focus:border-[#617B86] focus:outline-none"
                  required
                />
              </div>

              <label className="flex items-start gap-2.5 text-[12.5px] text-[#39454B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={confirmed}
                  onChange={(e) => setConfirmed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#27333A]"
                  required
                />
                <span>
                  I understand this request incurs no charge unless accepted by the clinician, and
                  confidential technical materials require an invention-specific NDA and explicit
                  clinician release.
                </span>
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="btn-secondary px-4 py-2 text-[13px]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!confirmed || !message.trim()}
                className="btn-primary px-5 py-2 text-[13px] disabled:opacity-45"
              >
                Send introduction request
              </button>
            </div>
          </form>
        </div>
      )}
    </CompanyShell>
  );
};
