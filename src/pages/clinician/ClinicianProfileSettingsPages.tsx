import React, { useState } from 'react';
import { BadgeCheck, FileText, ShieldCheck, Check } from 'lucide-react';
import { ClinicianShell } from './ClinicianDashboardPage';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useMarketplace } from '../../context/MarketplaceContext';
import { formatDate } from '../../utils/formatters';

export const ClinicianProfilePage: React.FC = () => {
  const { currentClinician } = useMarketplace();

  return (
    <ClinicianShell title="Profile & Verification">
      <div className="max-w-4xl space-y-6">
        <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#27333A]/10">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-[10px] bg-[#27333A] text-[#F4F2ED] text-[18px] font-semibold flex items-center justify-center">
                {currentClinician.initials}
              </div>
              <div>
                <h1 className="font-sans text-[22px] font-semibold text-[#27333A]">
                  {currentClinician.fullName}
                </h1>
                <p className="text-[13.5px] text-[#617B86]">
                  {currentClinician.role} · {currentClinician.specialty}
                </p>
              </div>
            </div>
            <StatusBadge status={currentClinician.verificationStatus} size="md" />
          </div>

          <dl className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-4 text-[13.5px]">
            <div>
              <dt className="text-[#617B86]">License Number</dt>
              <dd className="font-semibold text-[#27333A] mt-0.5">
                {currentClinician.licenseNumber} ({currentClinician.licensingState})
              </dd>
            </div>
            <div>
              <dt className="text-[#617B86]">Experience</dt>
              <dd className="font-semibold text-[#27333A] mt-0.5">
                {currentClinician.yearsExperience} years in clinical practice
              </dd>
            </div>
            <div>
              <dt className="text-[#617B86]">Employer (Never Shown Publicly)</dt>
              <dd className="font-semibold text-[#27333A] mt-0.5">{currentClinician.employer}</dd>
            </div>
            <div>
              <dt className="text-[#617B86]">Verified Date</dt>
              <dd className="font-semibold text-[#27333A] mt-0.5">
                {formatDate(currentClinician.verifiedAt)}
              </dd>
            </div>
          </dl>

          <div className="mt-6 pt-6 border-t border-[#27333A]/10">
            <h2 className="text-[14px] font-semibold text-[#27333A] mb-3 flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 text-[#617B86]" />
              Verification Documents on File (Simulated)
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {currentClinician.documents.map((doc) => (
                <div
                  key={doc.name}
                  className="rounded-[8px] border border-[#27333A]/10 bg-[#F4F2ED]/60 p-3.5 flex items-center gap-3"
                >
                  <FileText className="h-4 w-4 text-[#617B86] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-[#27333A] truncate">{doc.name}</p>
                    <p className="text-[11.5px] text-[#39454B]/75">
                      {doc.type} · {doc.size}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ClinicianShell>
  );
};

export const ClinicianSettingsPage: React.FC = () => {
  const { pushToast } = useMarketplace();
  const [notifyIntro, setNotifyIntro] = useState(true);
  const [notifyViews, setNotifyViews] = useState(true);
  const [notifyNda, setNotifyNda] = useState(true);

  return (
    <ClinicianShell title="Settings">
      <div className="max-w-3xl space-y-6">
        <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-6 sm:p-8 space-y-5">
          <div>
            <h1 className="font-sans text-[22px] font-semibold text-[#27333A]">
              Privacy &amp; notification preferences
            </h1>
            <p className="text-[13.5px] text-[#39454B]/80 mt-1">
              Control alerts for introduction requests, NDA signatures, and vault file activity.
            </p>
          </div>

          {[
            {
              checked: notifyIntro,
              set: setNotifyIntro,
              title: 'Company introduction requests',
              desc: 'Receive immediate notification when a medical device company requests an introduction.',
            },
            {
              checked: notifyNda,
              set: setNotifyNda,
              title: 'Invention-specific NDA milestones',
              desc: 'Alert when a company signs an agreement or when an NDA becomes fully signed.',
            },
            {
              checked: notifyViews,
              set: setNotifyViews,
              title: 'Confidential file view & download alerts',
              desc: 'Log and surface real-time notifications whenever authorized companies open or download released files.',
            },
          ].map((item) => (
            <label
              key={item.title}
              className="flex items-start justify-between gap-4 py-4 border-t border-[#27333A]/10 cursor-pointer"
            >
              <div>
                <p className="text-[14px] font-semibold text-[#27333A]">{item.title}</p>
                <p className="text-[12.5px] text-[#39454B]/80 mt-0.5">{item.desc}</p>
              </div>
              <input
                type="checkbox"
                checked={item.checked}
                onChange={(e) => item.set(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#27333A]"
              />
            </label>
          ))}

          <button
            type="button"
            onClick={() => pushToast('Preferences saved', 'Simulated notification settings updated.', 'success')}
            className="btn-primary px-5 py-2.5 text-[13px]"
          >
            <Check className="h-4 w-4" />
            Save preferences
          </button>
        </div>

        <div className="rounded-[12px] border border-[#27333A]/12 bg-[#DFE7E8]/45 p-6 flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-[#617B86] mt-0.5 shrink-0" />
          <div className="text-[12.5px] text-[#39454B] leading-relaxed">
            <p className="font-semibold text-[#27333A]">Production Security Architecture Note</p>
            <p className="mt-1">
              In production, Invendue enforces server-side role authorization, private object
              storage buckets (e.g. Amazon S3) with multipart uploads for multi-hundred-MB CAD and
              video files, short-lived signed download URLs, and immutable server-side audit
              logging.
            </p>
          </div>
        </div>
      </div>
    </ClinicianShell>
  );
};
