import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from '../common/BrandLogo';

interface PublicNavbarProps {
  transparentHero?: boolean;
}

const NAV_LINKS = [
  { label: 'How it works', to: '/how-it-works' },
  { label: 'For clinicians', to: '/#for-clinicians' },
  { label: 'For companies', to: '/#for-companies' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'FAQ', to: '/faq' },
];

export const PublicNavbar: React.FC<PublicNavbarProps> = ({ transparentHero = false }) => {
  const [scrolled, setScrolled] = useState(!transparentHero);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (!transparentHero) {
      setScrolled(true);
      return;
    }
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [transparentHero]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const isLightMode = transparentHero && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isLightMode
            ? 'bg-transparent py-6 border-b border-transparent'
            : 'bg-[#F4F2ED]/95 backdrop-blur-md py-3.5 border-b border-[#27333A]/10'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
          <Link to="/" aria-label="Invendue Home">
            <BrandLogo tone={isLightMode ? 'light' : 'dark'} />
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => {
              const isHash = item.to.includes('#');
              const isActive = !isHash && location.pathname === item.to;
              return isHash ? (
                <a
                  key={item.label}
                  href={item.to}
                  className={`nav-link-editorial text-[13.5px] font-medium tracking-[0.01em] transition-colors ${
                    isLightMode
                      ? 'text-[#F4F2ED]/90 hover:text-[#FFFFFF]'
                      : 'text-[#27333A]/80 hover:text-[#27333A]'
                  }`}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  data-active={isActive}
                  className={`nav-link-editorial text-[13.5px] font-medium tracking-[0.01em] transition-colors ${
                    isLightMode
                      ? 'text-[#F4F2ED]/90 hover:text-[#FFFFFF]'
                      : 'text-[#27333A]/80 hover:text-[#27333A]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/login"
              className={`text-[13.5px] font-medium px-3 py-2 rounded-[8px] transition-colors ${
                isLightMode
                  ? 'text-[#F4F2ED] hover:bg-[#F4F2ED]/10'
                  : 'text-[#27333A] hover:bg-[#27333A]/5'
              }`}
            >
              Sign in
            </Link>
            <Link
              to="/register/clinician"
              className={`px-4 py-2.5 text-[13px] font-medium rounded-[8px] transition-all inline-flex items-center gap-1.5 ${
                isLightMode
                  ? 'bg-[#F4F2ED] text-[#27333A] hover:bg-[#FFFFFF] hover:-translate-y-[1px]'
                  : 'btn-primary'
              }`}
            >
              List an invention
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={`lg:hidden p-2.5 rounded-[8px] transition-colors ${
              isLightMode ? 'text-[#F4F2ED] hover:bg-[#F4F2ED]/10' : 'text-[#27333A] hover:bg-[#27333A]/5'
            }`}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile full-screen slide-in navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[95] bg-[#F4F2ED] flex flex-col justify-between p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#27333A]/10">
                <BrandLogo tone="dark" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-2.5 rounded-[8px] text-[#27333A] hover:bg-[#E6E0D6]"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-2">
                {NAV_LINKS.map((item) =>
                  item.to.includes('#') ? (
                    <a
                      key={item.label}
                      href={item.to}
                      onClick={() => setMobileOpen(false)}
                      className="py-3.5 font-serif text-[26px] text-[#27333A] border-b border-[#27333A]/8"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      key={item.label}
                      to={item.to}
                      className="py-3.5 font-serif text-[26px] text-[#27333A] border-b border-[#27333A]/8"
                    >
                      {item.label}
                    </Link>
                  )
                )}
                <Link
                  to="/glossary"
                  className="py-3.5 font-serif text-[26px] text-[#27333A] border-b border-[#27333A]/8"
                >
                  Glossary
                </Link>
              </nav>
            </div>

            <div className="space-y-3 pt-6">
              <Link
                to="/register/clinician"
                className="btn-primary w-full py-3.5 text-[14px]"
              >
                List an invention
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/login"
                className="btn-secondary w-full py-3.5 text-[14px]"
              >
                Sign in to demo workspace
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
