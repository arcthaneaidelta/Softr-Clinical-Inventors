import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

export const PublicFooter: React.FC = () => {
  return (
    <footer className="bg-[#27333A] text-[#F4F2ED] relative overflow-hidden">
      {/* Subtle abstract medical-device technical line illustration */}
      <svg
        viewBox="0 0 600 320"
        className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-[0.07] text-[#DFE7E8]"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="1" fill="none">
          <circle cx="430" cy="160" r="130" />
          <circle cx="430" cy="160" r="88" strokeDasharray="4 6" />
          <circle cx="430" cy="160" r="42" />
          <line x1="250" y1="160" x2="585" y2="160" />
          <line x1="430" y1="15" x2="430" y2="305" />
          <rect x="140" y="132" width="160" height="56" rx="4" />
          <line x1="180" y1="112" x2="180" y2="208" />
          <line x1="260" y1="112" x2="260" y2="208" />
        </g>
      </svg>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-20 pb-12 relative z-10">
        {/* Large statement */}
        <div className="grid lg:grid-cols-12 gap-10 pb-16 border-b border-[#F4F2ED]/12">
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8FAAB5] font-semibold">
              INVENDUE · CLINICAL INNOVATION EXCHANGE
            </p>
            <h2 className="mt-4 font-serif text-[34px] sm:text-[46px] leading-[1.1] text-[#F4F2ED]">
              Have an idea worth moving forward?
            </h2>
            <p className="mt-4 text-[15px] text-[#DFE7E8]/78 max-w-xl leading-relaxed">
              Whether you are developing a clinical invention or looking for the next opportunity in
              medical innovation, we&apos;d love to hear from you.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start lg:items-end justify-end gap-3.5">
            <Link
              to="/register/clinician"
              className="px-5 py-3 rounded-[8px] bg-[#F4F2ED] text-[#27333A] text-[13.5px] font-medium hover:bg-[#FFFFFF] transition-all inline-flex items-center gap-2"
            >
              Submit an invention
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/company/marketplace"
              className="btn-light-outline px-5 py-3 text-[13.5px]"
            >
              Explore opportunities
            </Link>
          </div>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-[#F4F2ED]/10 text-[13.5px]">
          <div className="col-span-2 md:col-span-1">
            <BrandLogo tone="light" size="sm" />
            <p className="mt-3.5 text-[12.5px] text-[#DFE7E8]/65 leading-relaxed max-w-xs">
              Where clinical ideas find their next chapter. Built for confidential discovery and
              clinician-controlled intellectual property release.
            </p>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#8FAAB5] font-semibold mb-3.5">
              Marketplace
            </p>
            <ul className="space-y-2.5 text-[#DFE7E8]/80">
              <li>
                <Link to="/register/clinician" className="hover:text-[#FFFFFF] transition-colors">
                  Submit an invention
                </Link>
              </li>
              <li>
                <Link to="/company/marketplace" className="hover:text-[#FFFFFF] transition-colors">
                  Explore opportunities
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-[#FFFFFF] transition-colors">
                  How it works
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-[#FFFFFF] transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#8FAAB5] font-semibold mb-3.5">
              Resources
            </p>
            <ul className="space-y-2.5 text-[#DFE7E8]/80">
              <li>
                <Link to="/faq" className="hover:text-[#FFFFFF] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/glossary" className="hover:text-[#FFFFFF] transition-colors">
                  Plain-English Glossary
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#FFFFFF] transition-colors">
                  Interactive Demo Access
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#8FAAB5] font-semibold mb-3.5">
              Legal & Contact
            </p>
            <ul className="space-y-2.5 text-[#DFE7E8]/80">
              <li>
                <Link to="/privacy" className="hover:text-[#FFFFFF] transition-colors">
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#FFFFFF] transition-colors">
                  Terms
                </Link>
              </li>
              <li>
                <a
                  href="mailto:concierge@invendue.example"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom line */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#DFE7E8]/55">
          <p>© 2027 Invendue. Interactive Sales Demonstration Prototype.</p>
          <p>All listings, NDAs, and transactions shown use illustrative local mock data.</p>
        </div>
      </div>
    </footer>
  );
};
