import React from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  Bookmark,
  Send,
  Handshake,
  FileSignature,
  FolderLock,
  CreditCard,
  Building2,
  ArrowRight,
  Sparkles,
  EyeOff,
} from 'lucide-react';
import { AppShell, SidebarNavItem } from '../../components/layout/AppShell';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useMarketplace } from '../../context/MarketplaceContext';
import { formatDate } from '../../utils/formatters';

export const CompanyShell: React.FC<{
  title?: string;
  children: React.ReactNode;
}> = ({ title, children }) => {
  const { currentCompany, introRequests, ndas } = useMarketplace();

  const targetAccountId =
    currentCompany.id === 'comp-2' ? 'company-novamed' : 'company-medaxis';

  const pendingNdas = ndas.filter(
    (n) =>
      n.companyId === currentCompany.id &&
      !n.companySigned &&
      n.status !== 'Not initiated'
  ).length;

  const acceptedAwaitingSub =
    currentCompany.subscriptionStatus !== 'active' &&
    introRequests.some((r) => r.companyId === currentCompany.id && r.status === 'Accepted');

  const navItems: SidebarNavItem[] = [
    { label: 'Overview', to: '/company/dashboard', icon: LayoutDashboard, end: true },
    { label: 'Discover inventions', to: '/company/marketplace', icon: Compass },
    {
      label: 'Saved inventions',
      to: '/company/saved',
      icon: Bookmark,
      badge: currentCompany.savedInventionIds.length,
    },
    { label: 'Introduction requests', to: '/company/requests', icon: Send },
    { label: 'Active connections', to: '/company/connections', icon: Handshake },
    {
      label: 'NDA agreements',
      to: '/company/agreements',
      icon: FileSignature,
      badge: pendingNdas,
    },
    { label: 'Authorized files', to: '/company/files', icon: FolderLock },
    {
      label: 'Subscription',
      to: '/company/subscription',
      icon: CreditCard,
      badge: acceptedAwaitingSub ? 1 : 0,
    },
    { label: 'Company profile', to: '/company/profile', icon: Building2 },
  ];

  return (
    <AppShell
      variant="company"
      portalLabel="Medical Device Company Portal"
      navItems={navItems}
      headerTitle={title || currentCompany.name}
      userName={currentCompany.name}
      userSubtitle={`${currentCompany.contactName} · ${currentCompany.companyType}`}
      userInitials={currentCompany.initials}
      targetAccountId={targetAccountId}
    >
      {children}
    </AppShell>
  );
};

export const CompanyDashboardPage: React.FC = () => {
  const { currentCompany, inventions, introRequests } = useMarketplace();

  const publishedInventions = inventions.filter((i) => i.status === 'Published');
  const myReqs = introRequests.filter((r) => r.companyId === currentCompany.id);
  const pendingReqs = myReqs.filter((r) => r.status === 'Pending');
  const acceptedReqs = myReqs.filter((r) => r.status === 'Accepted');

  const needsSubscriptionActivation =
    acceptedReqs.length > 0 && currentCompany.subscriptionStatus !== 'active';

  return (
    <CompanyShell title="Company Overview">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-7 border-b border-[#27333A]/10">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <StatusBadge
              status={
                currentCompany.subscriptionStatus === 'active'
                  ? `Founding ${currentCompany.subscriptionPlan === 'annual' ? 'Annual' : 'Monthly'} Active`
                  : 'Browsing Free · No Active Subscription'
              }
            />
            <span className="text-[12px] text-[#617B86]">{currentCompany.country}</span>
          </div>
          <h1 className="font-sans text-[26px] sm:text-[32px] font-semibold tracking-tight text-[#27333A]">
            Discover what&apos;s being imagined in clinical practice.
          </h1>
          <p className="mt-1 text-[14px] text-[#39454B]/80">
            Signed in as <strong>{currentCompany.name}</strong> ({currentCompany.contactName}).
          </p>
        </div>

        <Link
          to="/company/marketplace"
          className="btn-primary px-5 py-3 text-[13.5px] shrink-0"
        >
          Browse marketplace
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Accepted Introduction -> Subscription Activation Banner (PRD 7.6) */}
      {needsSubscriptionActivation && (
        <div className="mt-6 rounded-[12px] border border-[#B77D69]/45 bg-[#27333A] text-[#F4F2ED] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-3.5">
            <div className="h-10 w-10 rounded-full bg-[#B77D69]/25 border border-[#B77D69]/50 flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="h-5 w-5 text-[#F4F2ED]" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#8FAAB5] font-semibold">
                ACTION REQUIRED · NEXT STAGE
              </p>
              <h2 className="font-sans text-[19px] font-semibold text-[#FFFFFF] mt-1">
                Your introduction has been accepted.
              </h2>
              <p className="mt-1 text-[13.5px] text-[#DFE7E8]/82 max-w-2xl">
                The next stage is subscription activation. Choose a Founding Monthly ($100/mo) or
                Founding Annual ($1,000/yr) plan to unlock the invention-specific NDA workflow.
              </p>
            </div>
          </div>
          <Link
            to="/company/subscription"
            className="px-5 py-3 rounded-[8px] bg-[#F4F2ED] text-[#27333A] text-[13.5px] font-medium hover:bg-[#FFFFFF] transition-colors inline-flex items-center justify-center gap-2 shrink-0"
          >
            Activate founding subscription
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      {/* KPI Widgets */}
      <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Available inventions', value: publishedInventions.length, sub: 'Anonymous listings' },
          {
            label: 'Saved inventions',
            value: currentCompany.savedInventionIds.length,
            sub: 'In your shortlist',
          },
          { label: 'Pending requests', value: pendingReqs.length, sub: 'Awaiting clinician response' },
          {
            label: 'Active connections',
            value: acceptedReqs.length,
            sub: 'Accepted introductions',
          },
        ].map((w) => (
          <div
            key={w.label}
            className="rounded-[10px] border border-[#27333A]/10 bg-[#FFFFFF] p-5"
          >
            <p className="text-[12px] text-[#617B86] font-medium">{w.label}</p>
            <p className="mt-3 text-[34px] font-semibold leading-none text-[#27333A]">{w.value}</p>
            <p className="mt-2.5 text-[11.5px] text-[#39454B]/70">{w.sub}</p>
          </div>
        ))}
      </div>

      {/* Featured Discovery Area */}
      <section className="mt-10">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#617B86] font-semibold">
              FEATURED DISCOVERY
            </p>
            <h2 className="font-sans text-[19px] font-semibold text-[#27333A] mt-0.5">
              Recently listed clinical inventions
            </h2>
          </div>
          <Link
            to="/company/marketplace"
            className="text-[13px] font-medium text-[#617B86] hover:text-[#27333A] inline-flex items-center gap-1"
          >
            View all {publishedInventions.length} listings
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {publishedInventions.slice(0, 3).map((inv) => (
            <Link
              key={inv.id}
              to={`/company/marketplace/${inv.id}`}
              className="group rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-6 flex flex-col justify-between hover:border-[#617B86] hover:-translate-y-[2px] hover:shadow-[0_14px_30px_-18px_rgba(39,51,58,0.22)] transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#617B86]">
                    {inv.specialty}
                  </span>
                  <StatusBadge status={inv.developmentStage} />
                </div>
                <h3 className="mt-3 text-[17px] font-semibold text-[#27333A] group-hover:text-[#617B86] transition-colors">
                  {inv.title}
                </h3>
                <p className="mt-1 text-[12px] text-[#39454B]/70">{inv.category}</p>
                <p className="mt-3 text-[13px] text-[#39454B]/85 line-clamp-3 leading-relaxed">
                  {inv.shortDescription}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#27333A]/10 flex items-center justify-between text-[11.5px] text-[#39454B]/75">
                <span className="inline-flex items-center gap-1.5">
                  <EyeOff className="h-3.5 w-3.5 text-[#617B86]" />
                  Verified clinician · Confidential
                </span>
                <span>{formatDate(inv.publishedAt || inv.submittedAt)}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </CompanyShell>
  );
};
