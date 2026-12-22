import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Stethoscope,
  Building2,
  ShieldCheck,
  FileText,
  Lock,
} from 'lucide-react';
import { PublicNavbar } from '../../components/public/PublicNavbar';
import { PublicFooter } from '../../components/public/PublicFooter';
import { ProcessSection } from '../../components/public/ProcessSection';
import { ConfidentialityShowcase } from '../../components/public/ConfidentialityShowcase';
import { PricingSection } from '../../components/public/PricingSection';
import { FaqAccordion } from '../../components/public/FaqAccordion';
import { GlossarySection } from '../../components/public/GlossarySection';
import { useMarketplace } from '../../context/MarketplaceContext';
import { AccountId } from '../../types/marketplace';

export const HowItWorksPage: React.FC = () => (
  <div className="min-h-screen bg-[#F4F2ED]">
    <PublicNavbar />
    <div className="pt-28 pb-10 max-w-[1320px] mx-auto px-5 sm:px-8">
      <p className="text-[11px] uppercase tracking-[0.2em] text-[#617B86] font-semibold">
        THE INVENDUE WORKFLOW
      </p>
      <h1 className="mt-3 font-serif text-[38px] sm:text-[52px] leading-[1.08] text-[#27333A] max-w-3xl">
        Structured confidentiality from first listing to technical diligence.
      </h1>
      <p className="mt-4 text-[16px] text-[#39454B] max-w-2xl leading-relaxed">
        Every interaction on Invendue follows a clear four-stage sequence designed to protect
        clinician intellectual property while giving medical device companies a serious, verified
        discovery channel.
      </p>
    </div>
    <ProcessSection />
    <ConfidentialityShowcase />
    <PublicFooter />
  </div>
);

export const PricingPage: React.FC = () => (
  <div className="min-h-screen bg-[#F4F2ED]">
    <PublicNavbar />
    <div className="pt-20">
      <PricingSection />
      <FaqAccordion />
    </div>
    <PublicFooter />
  </div>
);

export const FaqPage: React.FC = () => (
  <div className="min-h-screen bg-[#FFFFFF]">
    <PublicNavbar />
    <div className="pt-20">
      <FaqAccordion />
    </div>
    <PublicFooter />
  </div>
);

export const GlossaryPage: React.FC = () => (
  <div className="min-h-screen bg-[#F4F2ED]">
    <PublicNavbar />
    <div className="pt-20">
      <GlossarySection />
    </div>
    <PublicFooter />
  </div>
);

export const LegalPage: React.FC<{ variant: 'privacy' | 'terms' }> = ({ variant }) => {
  const isPrivacy = variant === 'privacy';
  return (
    <div className="min-h-screen bg-[#F4F2ED]">
      <PublicNavbar />
      <main className="pt-32 pb-24 max-w-4xl mx-auto px-5 sm:px-8">
        <div className="rounded-[12px] border border-[#27333A]/12 bg-[#FFFFFF] p-8 sm:p-12">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#27333A]/10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#617B86] font-semibold">
                LEGAL &amp; COMPLIANCE · VERSION 1.0-DEMO
              </p>
              <h1 className="mt-2 font-serif text-[34px] sm:text-[42px] text-[#27333A]">
                {isPrivacy
                  ? 'Privacy Policy & Confidentiality Framework'
                  : 'Terms of Service, Intellectual Property & Platform Disclaimer'}
              </h1>
            </div>
            <span className="text-[11.5px] font-mono bg-[#B77D69]/12 text-[#845242] border border-[#B77D69]/30 px-3 py-1 rounded">
              Illustrative Placeholder
            </span>
          </div>

          <div className="mt-6 rounded-[8px] border border-[#B77D69]/30 bg-[#B77D69]/8 p-4 text-[13px] text-[#27333A] leading-relaxed">
            <strong>Important Notice:</strong> The text below is illustrative demonstration content
            created for the Invendue interactive prototype. It is not attorney-reviewed legal advice
            and does not represent final enforceable agreements. Attorney-reviewed legal documents
            will govern the production platform.
          </div>

          <div className="mt-8 space-y-8 text-[14.5px] text-[#39454B] leading-relaxed">
            {isPrivacy ? (
              <>
                <section>
                  <h2 className="font-serif text-[24px] text-[#27333A] mb-2">
                    1. Anonymous Discovery &amp; Identity Protection
                  </h2>
                  <p>
                    Clinician inventor personal details — including full name, employer, license
                    number, email, and telephone number — are never published on public or company
                    marketplace invention cards. Identifying details are shared only after an
                    accepted introduction and completion of the applicable workflow.
                  </p>
                </section>
                <section>
                  <h2 className="font-serif text-[24px] text-[#27333A] mb-2">
                    2. Confidential Materials &amp; Granular Access Controls
                  </h2>
                  <p>
                    In production, confidential technical files (PDFs, prototype videos, engineering
                    drawings, and 3D CAD assemblies) are architected for isolated private object
                    storage with server-side role authorization, invention-specific NDA enforcement,
                    company-isolated permission records, short-lived signed download URLs, and
                    immutable audit logging.
                  </p>
                </section>
                <section>
                  <h2 className="font-serif text-[24px] text-[#27333A] mb-2">
                    3. Credential Verification Records
                  </h2>
                  <p>
                    Clinician license documents uploaded during registration are used strictly for
                    platform verification review and are never made available to medical device
                    companies.
                  </p>
                </section>
              </>
            ) : (
              <>
                <section>
                  <h2 className="font-serif text-[24px] text-[#27333A] mb-2">
                    1. Marketplace Role &amp; Platform Disclaimer
                  </h2>
                  <p>
                    Invendue operates as a curated discovery and confidential introduction platform
                    connecting independent clinician inventors with medical device manufacturers,
                    distributors, and R&amp;D organizations. Invendue does not provide legal
                    representation, patent prosecution, regulatory consulting, or valuation
                    guarantees.
                  </p>
                </section>
                <section>
                  <h2 className="font-serif text-[24px] text-[#27333A] mb-2">
                    2. Intellectual Property Ownership
                  </h2>
                  <p>
                    Submitting an invention listing or storing confidential materials in the
                    Invendue vault does not transfer ownership of intellectual property to Invendue
                    or to any browsing company. Any licensing, option, co-development, or assignment
                    terms are negotiated directly between the clinician inventor and the medical
                    device company.
                  </p>
                </section>
                <section>
                  <h2 className="font-serif text-[24px] text-[#27333A] mb-2">
                    3. Invention-Specific Confidentiality
                  </h2>
                  <p>
                    Each NDA on the platform is scoped to a single invention and a single company.
                    Completing an introduction or NDA does not obligate the clinician to release
                    every file; staged disclosure remains entirely at the clinician’s discretion.
                  </p>
                </section>
                <section>
                  <h2 className="font-serif text-[24px] text-[#27333A] mb-2">
                    4. Founding Company Subscription Timing
                  </h2>
                  <p>
                    Companies browse anonymous listings and submit introduction requests at no
                    charge. Applicable founding membership billing ($100/month or $1,000/year)
                    applies only after a clinician accepts an introduction request.
                  </p>
                </section>
              </>
            )}

            <div className="pt-6 border-t border-[#27333A]/10 flex flex-wrap gap-4 text-[13px]">
              <Link to="/privacy" className="text-[#617B86] hover:text-[#27333A] underline">
                Privacy &amp; Confidentiality
              </Link>
              <Link to="/terms" className="text-[#617B86] hover:text-[#27333A] underline">
                Terms, IP &amp; Disclaimer
              </Link>
              <Link to="/faq" className="text-[#617B86] hover:text-[#27333A] underline">
                Frequently Asked Questions
              </Link>
            </div>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
};

export const LoginPage: React.FC = () => {
  const { demoAccounts, switchAccount } = useMarketplace();
  const navigate = useNavigate();
  const [email, setEmail] = useState('o.morgan@clinical-innovation.demo');
  const [password, setPassword] = useState('••••••••••••');

  const handleEnterAccount = (accountId: AccountId, route: string) => {
    switchAccount(accountId);
    navigate(route);
  };

  const handleSimulatedLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const lower = email.toLowerCase();
    if (lower.includes('novamed')) {
      handleEnterAccount('company-novamed', '/company/dashboard');
    } else if (lower.includes('medaxis') || lower.includes('company')) {
      handleEnterAccount('company-medaxis', '/company/dashboard');
    } else if (lower.includes('admin')) {
      handleEnterAccount('admin-invendue', '/admin/dashboard');
    } else {
      handleEnterAccount('clinician-morgan', '/clinician/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F2ED] flex flex-col">
      <PublicNavbar />
      <main className="flex-1 pt-32 pb-20 max-w-[1160px] w-full mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: Simulated Sign In Form */}
          <div className="lg:col-span-5 rounded-[12px] border border-[#27333A]/14 bg-[#FFFFFF] p-8 sm:p-10">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#617B86] font-semibold">
              ACCOUNT ACCESS
            </p>
            <h1 className="mt-2 font-serif text-[32px] text-[#27333A]">Sign in to Invendue</h1>
            <p className="mt-2 text-[13.5px] text-[#39454B]">
              Enter simulated credentials or select a demonstration workspace on the right.
            </p>

            <form onSubmit={handleSimulatedLogin} className="mt-7 space-y-4">
              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Email address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] text-[#27333A] focus:border-[#617B86] focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] text-[#27333A] focus:border-[#617B86] focus:outline-none"
                  required
                />
              </div>

              <button type="submit" className="btn-primary w-full py-3 text-[13.5px] mt-2">
                Continue to workspace
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-7 pt-6 border-t border-[#27333A]/10 space-y-2.5 text-[13px]">
              <p className="text-[#39454B]/75">New to Invendue? Try simulated registration:</p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/register/clinician"
                  className="text-[#27333A] font-medium underline hover:text-[#617B86]"
                >
                  Register as Clinician
                </Link>
                <span className="text-[#27333A]/30">·</span>
                <Link
                  to="/register/company"
                  className="text-[#27333A] font-medium underline hover:text-[#617B86]"
                >
                  Register as Company
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Direct Demo Perspective Launchpad */}
          <div className="lg:col-span-7 rounded-[12px] border border-[#27333A]/12 bg-[#DFE7E8]/45 p-8 sm:p-10">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#617B86] font-semibold">
                  INTERACTIVE DEMO LAUNCHPAD
                </p>
                <h2 className="mt-1 font-serif text-[26px] text-[#27333A]">
                  Explore all four marketplace perspectives
                </h2>
              </div>
              <Lock className="h-5 w-5 text-[#617B86] shrink-0 hidden sm:block" />
            </div>
            <p className="mt-2 text-[13.5px] text-[#39454B] leading-relaxed">
              Every perspective below shares the same live local marketplace state. Actions taken as
              a company immediately update the clinician and administrator portals.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-3.5">
              {demoAccounts.map((acc) => (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() => handleEnterAccount(acc.id, acc.defaultRoute)}
                  className="text-left rounded-[10px] border border-[#27333A]/12 bg-[#FFFFFF] p-5 hover:border-[#617B86] hover:-translate-y-[1.5px] transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-9 w-9 rounded-[8px] bg-[#F4F2ED] border border-[#27333A]/10 flex items-center justify-center">
                      {acc.role === 'clinician' ? (
                        <Stethoscope className="h-4 w-4 text-[#617B86]" />
                      ) : acc.role === 'company' ? (
                        <Building2 className="h-4 w-4 text-[#617B86]" />
                      ) : (
                        <ShieldCheck className="h-4 w-4 text-[#B77D69]" />
                      )}
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#617B86] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="mt-4 text-[15px] font-semibold text-[#27333A]">{acc.label}</p>
                  <p className="mt-0.5 text-[12px] text-[#39454B]/75">{acc.sublabel}</p>
                </button>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-[#27333A]/10 flex items-center gap-2.5 text-[12px] text-[#39454B]/80">
              <FileText className="h-4 w-4 text-[#617B86] shrink-0" />
              <span>
                Tip: Use the persistent <strong>Demo Mode</strong> switcher in the bottom-left
                corner anytime to jump between accounts without losing state.
              </span>
            </div>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
};
