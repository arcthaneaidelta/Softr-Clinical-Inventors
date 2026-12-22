import React from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Lightbulb,
  MailOpen,
  Lock,
  FileSignature,
  Activity,
  BadgeCheck,
  Settings,
  Plus,
  ArrowRight,
  FolderLock,
  Users,
} from 'lucide-react';
import { AppShell, SidebarNavItem } from '../../components/layout/AppShell';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useMarketplace } from '../../context/MarketplaceContext';
import { formatDate } from '../../utils/formatters';

export const ClinicianShell: React.FC<{
  title?: string;
  children: React.ReactNode;
}> = ({ title, children }) => {
  const { currentClinician, introRequests, ndas } = useMarketplace();

  const pendingReqs = introRequests.filter(
    (r) => r.clinicianId === currentClinician.id && r.status === 'Pending'
  ).length;
  const awaitingNdas = ndas.filter(
    (n) =>
      n.clinicianId === currentClinician.id &&
      !n.clinicianSigned &&
      n.status !== 'Not initiated'
  ).length;

  const navItems: SidebarNavItem[] = [
    { label: 'Overview', to: '/clinician/dashboard', icon: LayoutDashboard, end: true },
    { label: 'My inventions', to: '/clinician/inventions', icon: Lightbulb },
    {
      label: 'Introduction requests',
      to: '/clinician/requests',
      icon: MailOpen,
      badge: pendingReqs,
    },
    { label: 'Confidential vault', to: '/clinician/vault', icon: Lock },
    {
      label: 'NDA agreements',
      to: '/clinician/agreements',
      icon: FileSignature,
      badge: awaitingNdas,
    },
    { label: 'Access activity', to: '/clinician/activity', icon: Activity },
    { label: 'Profile & verification', to: '/clinician/profile', icon: BadgeCheck },
    { label: 'Settings', to: '/clinician/settings', icon: Settings },
  ];

  return (
    <AppShell
      variant="clinician"
      portalLabel="Clinician Inventor Portal"
      navItems={navItems}
      headerTitle={title || 'Clinician Workspace'}
      userName={currentClinician.fullName}
      userSubtitle={`${currentClinician.role} · ${currentClinician.specialty} · ${currentClinician.verificationStatus}`}
      userInitials={currentClinician.initials}
      targetAccountId="clinician-morgan"
    >
      {children}
    </AppShell>
  );
};

export const ClinicianDashboardPage: React.FC = () => {
  const { currentClinician, inventions, introRequests, files, fileReleases, ndas } =
    useMarketplace();

  const myInventions = inventions.filter((i) => i.clinicianId === currentClinician.id);
  const publishedCount = myInventions.filter((i) => i.status === 'Published').length;
  const pendingReqs = introRequests.filter(
    (r) => r.clinicianId === currentClinician.id && r.status === 'Pending'
  );
  const activeDisclosures = new Set(
    fileReleases
      .filter((r) => r.clinicianId === currentClinician.id && r.active)
      .map((r) => `${r.inventionId}:${r.companyId}`)
  ).size;

  const widgets = [
    { label: 'Total inventions', value: myInventions.length, sub: 'In portfolio' },
    { label: 'Published listings', value: publishedCount, sub: 'Discoverable anonymously' },
    {
      label: 'Pending introduction requests',
      value: pendingReqs.length,
      sub: 'Awaiting your decision',
      highlight: pendingReqs.length > 0,
    },
    {
      label: 'Active confidential disclosures',
      value: activeDisclosures,
      sub: 'Companies with released files',
    },
  ];

  return (
    <ClinicianShell title="Overview">
      {/* Greeting Banner */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-7 border-b border-[#27333A]/10">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <StatusBadge status={currentClinician.verificationStatus} />
            <span className="text-[12px] text-[#617B86]">{currentClinician.specialty}</span>
          </div>
          <h1 className="font-sans text-[26px] sm:text-[32px] font-semibold tracking-tight text-[#27333A]">
            Good morning, {currentClinician.titlePrefix}.
          </h1>
          <p className="mt-1 text-[14.5px] text-[#39454B]/80">
            Here&apos;s what&apos;s happening with your inventions.
          </p>
        </div>

        <Link
          to="/clinician/inventions/new"
          className="btn-primary px-5 py-3 text-[13.5px] shrink-0"
        >
          <Plus className="h-4 w-4" />
          Submit new invention
        </Link>
      </div>

      {/* KPI Widgets */}
      <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {widgets.map((w) => (
          <div
            key={w.label}
            className="rounded-[10px] border border-[#27333A]/10 bg-[#FFFFFF] p-5 flex flex-col justify-between"
          >
            <p className="text-[12px] text-[#617B86] font-medium">{w.label}</p>
            <p
              className={`mt-3 text-[34px] font-semibold leading-none tracking-tight ${
                w.highlight ? 'text-[#B77D69]' : 'text-[#27333A]'
              }`}
            >
              {w.value}
            </p>
            <p className="mt-2.5 text-[11.5px] text-[#39454B]/70">{w.sub}</p>
          </div>
        ))}
      </div>

      {/* Actionable Alerts if pending requests or unsigned NDAs */}
      {pendingReqs.length > 0 && (
        <div className="mt-6 rounded-[10px] border border-[#B77D69]/30 bg-[#FFFFFF] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#B77D69] shrink-0" />
            <div>
              <p className="text-[14px] font-semibold text-[#27333A]">
                You have {pendingReqs.length} pending company introduction request
                {pendingReqs.length > 1 ? 's' : ''}.
              </p>
              <p className="text-[13px] text-[#39454B]/80 mt-0.5">
                Review each company&apos;s background before deciding whether to accept. Accepting
                never automatically unlocks confidential files.
              </p>
            </div>
          </div>
          <Link
            to="/clinician/requests"
            className="btn-primary px-4 py-2.5 text-[13px] shrink-0"
          >
            Review requests
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {/* YOUR INVENTION PORTFOLIO */}
      <section className="mt-10">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#617B86] font-semibold">
              YOUR INVENTION PORTFOLIO
            </p>
            <h2 className="font-sans text-[19px] font-semibold text-[#27333A] mt-0.5">
              Active submissions and confidential vaults
            </h2>
          </div>
          <Link
            to="/clinician/vault"
            className="text-[13px] font-medium text-[#617B86] hover:text-[#27333A] inline-flex items-center gap-1"
          >
            Open confidential vault
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {myInventions.map((inv) => {
            const reqCount = introRequests.filter((r) => r.inventionId === inv.id).length;
            const fileCount = files.filter((f) => f.inventionId === inv.id).length;
            const signedNdas = ndas.filter(
              (n) => n.inventionId === inv.id && n.status === 'Fully signed'
            ).length;

            return (
              <Link
                key={inv.id}
                to={`/clinician/inventions/${inv.id}`}
                className="group rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-6 flex flex-col justify-between hover:border-[#617B86] hover:shadow-[0_14px_30px_-18px_rgba(39,51,58,0.22)] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <StatusBadge status={inv.status} />
                    <span className="text-[11.5px] text-[#39454B]/65">
                      Submitted {formatDate(inv.submittedAt)}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[17px] font-semibold text-[#27333A] group-hover:text-[#617B86] transition-colors">
                    {inv.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] text-[#617B86]">{inv.category}</p>
                  <p className="mt-3 text-[13px] text-[#39454B]/85 line-clamp-2 leading-relaxed">
                    {inv.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#27333A]/10 flex items-center justify-between text-[12px] text-[#39454B]">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#617B86]" />
                    {reqCount} request{reqCount !== 1 ? 's' : ''}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FolderLock className="h-3.5 w-3.5 text-[#617B86]" />
                    {fileCount} confidential file{fileCount !== 1 ? 's' : ''}
                  </span>
                  <span className="text-[#617B86] font-medium">
                    {signedNdas} NDA{signedNdas !== 1 ? 's' : ''}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </ClinicianShell>
  );
};
