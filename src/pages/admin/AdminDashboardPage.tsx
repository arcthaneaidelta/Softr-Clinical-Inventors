import React from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Stethoscope,
  BadgeCheck,
  Building2,
  Lightbulb,
  Handshake,
  FileSignature,
  CreditCard,
  Activity,
  Scale,
  Settings,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { AppShell, SidebarNavItem } from '../../components/layout/AppShell';
import { useMarketplace } from '../../context/MarketplaceContext';

export const AdminShell: React.FC<{
  title?: string;
  children: React.ReactNode;
}> = ({ title, children }) => {
  const { clinicians, inventions } = useMarketplace();
  const pendingVerifications = clinicians.filter(
    (c) => c.verificationStatus === 'Pending verification'
  ).length;
  const pendingInventions = inventions.filter((i) => i.status === 'Pending review').length;

  const navItems: SidebarNavItem[] = [
    { label: 'Overview', to: '/admin/dashboard', icon: LayoutDashboard, end: true },
    { label: 'Clinicians', to: '/admin/clinicians', icon: Stethoscope },
    {
      label: 'Verification',
      to: '/admin/verification',
      icon: BadgeCheck,
      badge: pendingVerifications,
    },
    { label: 'Companies', to: '/admin/companies', icon: Building2 },
    {
      label: 'Inventions',
      to: '/admin/inventions',
      icon: Lightbulb,
      badge: pendingInventions,
    },
    { label: 'Introduction requests', to: '/admin/requests', icon: Handshake },
    { label: 'NDA agreements', to: '/admin/agreements', icon: FileSignature },
    { label: 'Subscriptions', to: '/admin/subscriptions', icon: CreditCard },
    { label: 'File activity', to: '/admin/activity', icon: Activity },
    { label: 'Legal acceptances', to: '/admin/legal', icon: Scale },
    { label: 'Settings', to: '/admin/settings', icon: Settings },
  ];

  return (
    <AppShell
      variant="admin"
      portalLabel="Invendue Operations Console"
      navItems={navItems}
      headerTitle={title || 'Administration'}
      userName="Invendue Admin"
      userSubtitle="Trust, Verification & Marketplace Operations"
      userInitials="IA"
      targetAccountId="admin-invendue"
    >
      {children}
    </AppShell>
  );
};

export const AdminDashboardPage: React.FC = () => {
  const { clinicians, companies, inventions, introRequests, ndas, activityLogs } = useMarketplace();

  const verifiedClinicians = clinicians.filter((c) => c.verificationStatus === 'Verified').length;
  const pendingVerifications = clinicians.filter(
    (c) => c.verificationStatus === 'Pending verification'
  ).length;
  const publishedInventions = inventions.filter((i) => i.status === 'Published').length;
  const pendingInventions = inventions.filter((i) => i.status === 'Pending review').length;
  const pendingIntros = introRequests.filter((r) => r.status === 'Pending').length;
  const activeSubs = companies.filter((c) => c.subscriptionStatus === 'active').length;

  const metrics = [
    { label: 'Registered clinicians', value: clinicians.length },
    { label: 'Verified clinicians', value: verifiedClinicians },
    { label: 'Pending verification', value: pendingVerifications, alert: pendingVerifications > 0 },
    { label: 'Registered companies', value: companies.length },
    { label: 'Published inventions', value: publishedInventions },
    { label: 'Pending intro requests', value: pendingIntros },
    { label: 'Active subscriptions', value: activeSubs },
  ];

  const funnelRows = [
    { label: 'Published Listings', count: publishedInventions, max: Math.max(1, inventions.length) },
    {
      label: 'Introduction Requests',
      count: introRequests.length,
      max: Math.max(1, inventions.length),
    },
    {
      label: 'Accepted Introductions',
      count: introRequests.filter((r) => r.status === 'Accepted').length,
      max: Math.max(1, inventions.length),
    },
    {
      label: 'Fully Signed NDAs',
      count: ndas.filter((n) => n.status === 'Fully signed').length,
      max: Math.max(1, inventions.length),
    },
  ];

  return (
    <AdminShell title="Operations Overview">
      <div className="pb-6 border-b border-[#27333A]/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#617B86] font-semibold">
            MARKETPLACE GOVERNANCE
          </p>
          <h1 className="mt-1 font-sans text-[26px] font-semibold text-[#27333A]">
            Operations overview
          </h1>
          <p className="mt-1 text-[13.5px] text-[#39454B]/80">
            Verify clinician credentials, approve anonymous listings, and monitor compliance records.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/admin/verification" className="btn-primary px-4 py-2 text-[12.5px]">
            Review verification ({pendingVerifications})
          </Link>
          <Link to="/admin/inventions" className="btn-secondary px-4 py-2 text-[12.5px]">
            Approve listings ({pendingInventions})
          </Link>
        </div>
      </div>

      {/* 7 Required Admin Metrics */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3.5">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-[10px] border border-[#27333A]/12 bg-[#FFFFFF] p-4 flex flex-col justify-between"
          >
            <p className="text-[11.5px] text-[#617B86] font-medium leading-snug">{m.label}</p>
            <p
              className={`mt-3 text-[28px] font-semibold leading-none ${
                m.alert ? 'text-[#B77D69]' : 'text-[#27333A]'
              }`}
            >
              {m.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-7 grid lg:grid-cols-12 gap-6">
        {/* Clean restrained marketplace funnel chart */}
        <div className="lg:col-span-7 rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                WORKFLOW CONVERSION
              </p>
              <h2 className="font-sans text-[16px] font-semibold text-[#27333A] mt-0.5">
                Listing-to-NDA progression
              </h2>
            </div>
            <span className="text-[11.5px] text-[#39454B]/70">Live demo state</span>
          </div>

          <div className="space-y-4">
            {funnelRows.map((row) => {
              const pct = Math.min(100, Math.round((row.count / row.max) * 100));
              return (
                <div key={row.label}>
                  <div className="flex justify-between text-[13px] mb-1.5">
                    <span className="font-medium text-[#27333A]">{row.label}</span>
                    <span className="font-mono text-[#617B86]">{row.count}</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[#F4F2ED] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#617B86] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Queues requiring attention */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-5">
            <h2 className="font-sans text-[15px] font-semibold text-[#27333A]">
              Action queues
            </h2>
            <div className="mt-4 space-y-2.5">
              <Link
                to="/admin/verification"
                className="flex items-center justify-between p-3.5 rounded-[8px] border border-[#27333A]/10 bg-[#F4F2ED]/60 hover:border-[#617B86] transition-colors"
              >
                <div>
                  <p className="text-[13.5px] font-semibold text-[#27333A]">
                    Clinician verification queue
                  </p>
                  <p className="text-[12px] text-[#617B86]">
                    {pendingVerifications} pending credential review
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#617B86]" />
              </Link>

              <Link
                to="/admin/inventions"
                className="flex items-center justify-between p-3.5 rounded-[8px] border border-[#27333A]/10 bg-[#F4F2ED]/60 hover:border-[#617B86] transition-colors"
              >
                <div>
                  <p className="text-[13.5px] font-semibold text-[#27333A]">
                    Invention listing approvals
                  </p>
                  <p className="text-[12px] text-[#617B86]">
                    {pendingInventions} pending publication review
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#617B86]" />
              </Link>

              <Link
                to="/admin/activity"
                className="flex items-center justify-between p-3.5 rounded-[8px] border border-[#27333A]/10 bg-[#F4F2ED]/60 hover:border-[#617B86] transition-colors"
              >
                <div>
                  <p className="text-[13.5px] font-semibold text-[#27333A]">Audit &amp; file logs</p>
                  <p className="text-[12px] text-[#617B86]">
                    {activityLogs.length} recorded platform events
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#617B86]" />
              </Link>
            </div>
          </div>

          <div className="rounded-[10px] border border-[#27333A]/12 bg-[#DFE7E8]/45 p-4 flex items-start gap-2.5 text-[12px] text-[#39454B]">
            <ShieldCheck className="h-4 w-4 text-[#617B86] mt-0.5 shrink-0" />
            <span>
              <strong>Least-Privilege Oversight:</strong> Administrators verify credentials,
              approve anonymous public listings, and audit metadata without unrestricted access to
              clinicians’ private CAD/prototype vaults.
            </span>
          </div>
        </div>
      </div>
    </AdminShell>
  );
};
