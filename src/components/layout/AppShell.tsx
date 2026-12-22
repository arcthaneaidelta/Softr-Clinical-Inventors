import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bell,
  Menu,
  X,
  Check,
  ExternalLink,
  LogOut,
  ArrowLeftRight,
} from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { useMarketplace } from '../../context/MarketplaceContext';
import { AccountId } from '../../types/marketplace';
import { formatDateTime } from '../../utils/formatters';

export interface SidebarNavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  end?: boolean;
}

interface AppShellProps {
  variant: 'clinician' | 'company' | 'admin';
  portalLabel: string;
  navItems: SidebarNavItem[];
  headerTitle?: string;
  userName: string;
  userSubtitle: string;
  userInitials: string;
  targetAccountId: AccountId;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  variant,
  portalLabel,
  navItems,
  headerTitle,
  userName,
  userSubtitle,
  userInitials,
  targetAccountId,
  children,
}) => {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    demoAccounts,
    switchAccount,
  } = useMarketplace();

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const navigate = useNavigate();

  const notifRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const myNotifications = notifications.filter((n) => n.targetAccountId === targetAccountId);
  const unreadCount = myNotifications.filter((n) => !n.read).length;

  const isDarkSidebar = variant === 'company' || variant === 'admin';
  const sidebarBg =
    variant === 'clinician'
      ? 'bg-[#FFFFFF] border-r border-[#27333A]/10 text-[#27333A]'
      : variant === 'company'
        ? 'bg-[#27333A] border-r border-[#27333A] text-[#F4F2ED]'
        : 'bg-[#39454B] border-r border-[#27333A]/40 text-[#F4F2ED]';

  const renderNavLinks = (onSelect?: () => void) => (
    <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label={`${portalLabel} navigation`}>
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onSelect}
            className={({ isActive }) =>
              `flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-[8px] text-[13.5px] font-medium transition-colors min-h-[42px] ${
                isDarkSidebar
                  ? isActive
                    ? 'bg-[#F4F2ED]/14 text-[#FFFFFF]'
                    : 'text-[#DFE7E8]/75 hover:bg-[#F4F2ED]/8 hover:text-[#FFFFFF]'
                  : isActive
                    ? 'bg-[#DFE7E8]/80 text-[#27333A]'
                    : 'text-[#39454B]/80 hover:bg-[#F4F2ED] hover:text-[#27333A]'
              }`
            }
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Icon className="h-4 w-4 shrink-0 opacity-85" />
              <span className="truncate">{item.label}</span>
            </span>
            {item.badge !== undefined && item.badge > 0 && (
              <span
                className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                  isDarkSidebar
                    ? 'bg-[#B77D69] text-[#FFFFFF]'
                    : 'bg-[#B77D69]/18 text-[#845242]'
                }`}
              >
                {item.badge}
              </span>
            )}
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#F4F2ED] text-[#27333A] flex">
      {/* Desktop Sidebar */}
      <aside className={`hidden lg:flex lg:flex-col w-[264px] shrink-0 sticky top-0 h-screen ${sidebarBg}`}>
        <div
          className={`px-5 py-5 border-b ${
            isDarkSidebar ? 'border-[#F4F2ED]/12' : 'border-[#27333A]/10'
          }`}
        >
          <Link to="/" aria-label="Invendue Home">
            <BrandLogo tone={isDarkSidebar ? 'light' : 'dark'} size="sm" />
          </Link>
          <p
            className={`mt-2 text-[10.5px] uppercase tracking-[0.16em] font-semibold ${
              isDarkSidebar ? 'text-[#8FAAB5]' : 'text-[#617B86]'
            }`}
          >
            {portalLabel}
          </p>
        </div>

        {renderNavLinks()}

        <div
          className={`p-4 border-t text-[12px] ${
            isDarkSidebar
              ? 'border-[#F4F2ED]/12 text-[#DFE7E8]/70'
              : 'border-[#27333A]/10 text-[#39454B]/75'
          }`}
        >
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 hover:underline"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Return to public website
          </Link>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-[85] lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#27333A]/50"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className={`relative z-10 w-[280px] max-w-[85vw] flex flex-col h-full ${sidebarBg}`}>
            <div
              className={`px-5 py-4 border-b flex items-center justify-between ${
                isDarkSidebar ? 'border-[#F4F2ED]/12' : 'border-[#27333A]/10'
              }`}
            >
              <div>
                <BrandLogo tone={isDarkSidebar ? 'light' : 'dark'} size="sm" />
                <p
                  className={`mt-1 text-[10px] uppercase tracking-[0.14em] font-semibold ${
                    isDarkSidebar ? 'text-[#8FAAB5]' : 'text-[#617B86]'
                  }`}
                >
                  {portalLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="p-2 rounded-[8px] opacity-80 hover:opacity-100"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {renderNavLinks(() => setMobileNavOpen(false))}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-[#FFFFFF]/92 backdrop-blur-md border-b border-[#27333A]/10 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 rounded-[8px] text-[#27333A] hover:bg-[#F4F2ED]"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <p className="text-[13.5px] font-semibold text-[#27333A] truncate">
                {headerTitle || portalLabel}
              </p>
              <p className="text-[11.5px] text-[#617B86] truncate hidden sm:block">
                {userSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Notification Bell */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => {
                  setAccountMenuOpen(false);
                  setNotifOpen((v) => !v);
                }}
                className="relative h-10 w-10 rounded-[8px] border border-[#27333A]/12 bg-[#FFFFFF] hover:bg-[#F4F2ED] flex items-center justify-center transition-colors"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4 text-[#27333A]" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 min-w-[16px] px-1 rounded-full bg-[#B77D69] text-[#FFFFFF] text-[10px] font-semibold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-[320px] sm:w-[360px] rounded-[12px] border border-[#27333A]/15 bg-[#FFFFFF] shadow-[0_22px_50px_-18px_rgba(39,51,58,0.28)] overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-[#27333A]/10 flex items-center justify-between bg-[#F4F2ED]/60">
                    <span className="text-[12.5px] font-semibold text-[#27333A]">
                      Notifications ({unreadCount} unread)
                    </span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={() => markAllNotificationsRead(targetAccountId)}
                        className="text-[11.5px] text-[#617B86] hover:text-[#27333A] inline-flex items-center gap-1"
                      >
                        <Check className="h-3 w-3" />
                        Mark all read
                      </button>
                    )}
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-[#27333A]/8">
                    {myNotifications.length === 0 ? (
                      <p className="p-6 text-center text-[13px] text-[#39454B]/70">
                        No notifications yet.
                      </p>
                    ) : (
                      myNotifications.map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => {
                            markNotificationRead(n.id);
                            setNotifOpen(false);
                            navigate(n.linkTo);
                          }}
                          className={`w-full text-left px-4 py-3 hover:bg-[#F4F2ED]/70 transition-colors flex items-start gap-2.5 ${
                            !n.read ? 'bg-[#DFE7E8]/28' : ''
                          }`}
                        >
                          <span
                            className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${
                              !n.read ? 'bg-[#B77D69]' : 'bg-transparent'
                            }`}
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-[12.5px] font-semibold text-[#27333A] leading-snug">
                              {n.title}
                            </p>
                            <p className="text-[12px] text-[#39454B]/80 mt-0.5 leading-snug">
                              {n.message}
                            </p>
                            <p className="text-[11px] text-[#617B86] mt-1">
                              {formatDateTime(n.createdAt)}
                            </p>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Account Menu */}
            <div className="relative" ref={accountRef}>
              <button
                type="button"
                onClick={() => {
                  setNotifOpen(false);
                  setAccountMenuOpen((v) => !v);
                }}
                className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-[8px] border border-[#27333A]/12 bg-[#FFFFFF] hover:bg-[#F4F2ED] transition-colors min-h-[40px]"
                aria-label="Account menu"
              >
                <span className="h-7 w-7 rounded-[6px] bg-[#27333A] text-[#F4F2ED] text-[11px] font-semibold flex items-center justify-center">
                  {userInitials}
                </span>
                <span className="text-[13px] font-medium text-[#27333A] hidden sm:inline max-w-[140px] truncate">
                  {userName}
                </span>
              </button>

              {accountMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-[12px] border border-[#27333A]/15 bg-[#FFFFFF] p-2 shadow-[0_22px_50px_-18px_rgba(39,51,58,0.28)] z-50">
                  <div className="px-3 py-2 border-b border-[#27333A]/10">
                    <p className="text-[13px] font-semibold text-[#27333A]">{userName}</p>
                    <p className="text-[11.5px] text-[#617B86] truncate">{userSubtitle}</p>
                  </div>
                  <div className="py-1.5">
                    <p className="px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                      Switch Demo Account
                    </p>
                    {demoAccounts.map((acc) => (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => {
                          switchAccount(acc.id);
                          setAccountMenuOpen(false);
                          navigate(acc.defaultRoute);
                        }}
                        className="w-full text-left px-3 py-2 rounded-[7px] text-[12.5px] text-[#27333A] hover:bg-[#F4F2ED] flex items-center justify-between"
                      >
                        <span className="truncate">{acc.label}</span>
                        <ArrowLeftRight className="h-3 w-3 text-[#617B86] shrink-0" />
                      </button>
                    ))}
                  </div>
                  <div className="pt-1.5 border-t border-[#27333A]/10">
                    <Link
                      to="/"
                      onClick={() => setAccountMenuOpen(false)}
                      className="w-full px-3 py-2 rounded-[7px] text-[12.5px] text-[#39454B] hover:bg-[#F4F2ED] flex items-center gap-2"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Exit to public website
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-7 pb-20 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
