import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Building2 } from 'lucide-react';
import { PublicNavbar } from '../../components/public/PublicNavbar';
import { PublicFooter } from '../../components/public/PublicFooter';
import { useMarketplace } from '../../context/MarketplaceContext';
import { MEDICAL_CATEGORIES } from '../../data/mockData';
import { CompanyProfile } from '../../types/marketplace';

const COMPANY_TYPES: CompanyProfile['companyType'][] = [
  'Medical device manufacturer',
  'Distributor',
  'Medical technology company',
  'Healthcare product company',
  'Research and development organization',
];

export const CompanyRegisterPage: React.FC = () => {
  const { registerCompany, switchAccount } = useMarketplace();
  const navigate = useNavigate();

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    website: '',
    country: 'United States',
    companyType: 'Medical device manufacturer' as CompanyProfile['companyType'],
    categories: ['Anesthesia and Airway Management'] as string[],
    contactName: '',
    contactRole: '',
    description: '',
    acceptLegal: false,
  });

  const toggleCategory = (cat: string) => {
    setForm((prev) => ({
      ...prev,
      categories: prev.categories.includes(cat)
        ? prev.categories.filter((c) => c !== cat)
        : [...prev.categories, cat],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.email.trim() || !form.contactName.trim()) {
      setError('Please complete company name, business email, and primary contact name.');
      return;
    }
    if (!form.acceptLegal) {
      setError('Please accept the illustrative company marketplace terms to proceed.');
      return;
    }

    registerCompany({
      name: form.name.trim(),
      email: form.email.trim(),
      website: form.website.trim() || 'https://company.example',
      country: form.country.trim(),
      companyType: form.companyType,
      categories: form.categories.length > 0 ? form.categories : [MEDICAL_CATEGORIES[0]],
      contactName: form.contactName.trim(),
      contactRole: form.contactRole.trim() || 'Business Development',
      description:
        form.description.trim() ||
        'Medical device organization evaluating clinician-originated innovations.',
    });
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F4F2ED] flex flex-col">
      <PublicNavbar />

      <main className="flex-1 pt-32 pb-24 max-w-3xl w-full mx-auto px-5 sm:px-8">
        {submitted ? (
          <div className="rounded-[12px] border border-[#27333A]/14 bg-[#FFFFFF] p-8 sm:p-12 text-center">
            <div className="mx-auto h-14 w-14 rounded-full bg-[#DFE7E8] flex items-center justify-center">
              <CheckCircle2 className="h-7 w-7 text-[#617B86]" />
            </div>
            <h1 className="mt-5 font-serif text-[32px] sm:text-[38px] text-[#27333A]">
              Your company profile has been created.
            </h1>
            <p className="mt-3 text-[15px] text-[#39454B] max-w-lg mx-auto leading-relaxed">
              Continue to your marketplace dashboard to explore anonymous clinician inventions.
              Browsing is free; founding membership is only activated after a clinician accepts your
              introduction request.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  switchAccount('company-medaxis');
                  navigate('/company/dashboard');
                }}
                className="btn-primary px-6 py-3 text-[13.5px]"
              >
                Continue to marketplace dashboard
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  switchAccount('company-novamed');
                  navigate('/company/marketplace');
                }}
                className="btn-secondary px-5 py-3 text-[13.5px]"
              >
                Browse as Unsubscribed Company (NovaMed)
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-[12px] border border-[#27333A]/14 bg-[#FFFFFF] p-6 sm:p-10"
          >
            <div className="pb-6 border-b border-[#27333A]/10 flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#617B86] font-semibold">
                  MEDICAL DEVICE COMPANY REGISTRATION
                </p>
                <h1 className="mt-2 font-serif text-[30px] sm:text-[36px] text-[#27333A]">
                  Create your discovery profile
                </h1>
                <p className="mt-1.5 text-[13.5px] text-[#39454B]">
                  No credit card is required to register or browse anonymous invention listings.
                </p>
              </div>
              <Building2 className="h-6 w-6 text-[#617B86] shrink-0 hidden sm:block mt-1" />
            </div>

            {error && (
              <div className="mt-5 rounded-[8px] border border-[#B77D69]/35 bg-[#B77D69]/10 px-4 py-3 text-[13px] text-[#845242]">
                {error}
              </div>
            )}

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Company name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Vespera Medical Inc."
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Business email *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="innovation@company.com"
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Website
                </label>
                <input
                  type="url"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  placeholder="https://company.com"
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Country
                </label>
                <input
                  type="text"
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Company type
                </label>
                <select
                  value={form.companyType}
                  onChange={(e) =>
                    setForm({ ...form, companyType: e.target.value as CompanyProfile['companyType'] })
                  }
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] bg-[#FFFFFF] focus:border-[#617B86] focus:outline-none"
                >
                  {COMPANY_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Contact person&apos;s name *
                </label>
                <input
                  type="text"
                  value={form.contactName}
                  onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                  placeholder="Full name"
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Contact role
                </label>
                <input
                  type="text"
                  value={form.contactRole}
                  onChange={(e) => setForm({ ...form, contactRole: e.target.value })}
                  placeholder="e.g. VP of External Innovation"
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[12px] font-medium text-[#27333A] mb-2">
                  Medical device categories of interest
                </label>
                <div className="flex flex-wrap gap-2">
                  {MEDICAL_CATEGORIES.map((cat) => {
                    const active = form.categories.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => toggleCategory(cat)}
                        className={`px-3 py-1.5 rounded-[7px] border text-[12px] transition-colors ${
                          active
                            ? 'bg-[#27333A] text-[#F4F2ED] border-[#27333A]'
                            : 'bg-[#F4F2ED]/60 text-[#39454B] border-[#27333A]/15 hover:border-[#617B86]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                  Company description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Briefly describe your product portfolio, clinical focus, and licensing or co-development capabilities..."
                  className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                />
              </div>
            </div>

            <label className="mt-6 flex items-start gap-3 p-4 rounded-[8px] border border-[#27333A]/12 bg-[#F4F2ED]/50 cursor-pointer">
              <input
                type="checkbox"
                checked={form.acceptLegal}
                onChange={(e) => setForm({ ...form, acceptLegal: e.target.checked })}
                className="mt-1 h-4 w-4 accent-[#27333A]"
              />
              <span className="text-[13px] text-[#39454B] leading-relaxed">
                I accept the illustrative{' '}
                <Link to="/terms" target="_blank" className="text-[#27333A] underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="/privacy" target="_blank" className="text-[#27333A] underline">
                  Confidentiality Framework
                </Link>{' '}
                (v1.0-demo) on behalf of my organization.
              </span>
            </label>

            <div className="mt-7 pt-6 border-t border-[#27333A]/10 flex items-center justify-between gap-4">
              <Link to="/login" className="text-[13px] text-[#617B86] hover:text-[#27333A]">
                Already have an account? Sign in
              </Link>
              <button type="submit" className="btn-primary px-6 py-3 text-[13.5px]">
                Create company profile
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}
      </main>

      <PublicFooter />
    </div>
  );
};
