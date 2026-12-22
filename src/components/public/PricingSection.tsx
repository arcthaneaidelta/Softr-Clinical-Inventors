import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';

export const PricingSection: React.FC = () => {
  return (
    <section className="py-24 sm:py-28 bg-[#F4F2ED]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#617B86] font-semibold">
            FOUNDING COMPANY MEMBERSHIP
          </p>
          <h2 className="mt-3 font-serif text-[34px] sm:text-[46px] leading-[1.08] text-[#27333A]">
            Straightforward access. Meaningful connections.
          </h2>
          <p className="mt-4 text-[15px] text-[#39454B] leading-relaxed">
            Clinician inventors submit and manage inventions at no cost. Medical device companies
            browse anonymous listings freely and activate membership only when an introduction is
            accepted.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl">
          {/* Founding Monthly */}
          <div className="rounded-[12px] border border-[#27333A]/14 bg-[#FFFFFF] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[12px] uppercase tracking-[0.16em] text-[#617B86] font-semibold">
                  Founding Monthly
                </span>
                <span className="text-[11px] text-[#39454B]/70 bg-[#F4F2ED] px-2.5 py-1 rounded">
                  Flexible
                </span>
              </div>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-[44px] font-semibold tracking-tight text-[#27333A]">
                  $100
                </span>
                <span className="text-[14px] text-[#39454B]/75">/ month</span>
              </div>

              <div className="my-7 h-[1px] bg-[#27333A]/10" />

              <ul className="space-y-3.5 text-[14px] text-[#39454B]">
                {[
                  'Access to anonymous invention listings.',
                  'Request clinician introductions.',
                  'Access to accepted introductions subject to the applicable payment and NDA workflow.',
                  'Manage subscription through customer portal.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-[#617B86] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9">
              <Link
                to="/register/company"
                className="btn-secondary w-full py-3.5 text-[13.5px]"
              >
                Join as a founding company
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Founding Annual */}
          <div className="rounded-[12px] border border-[#27333A] bg-[#27333A] text-[#F4F2ED] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[12px] uppercase tracking-[0.16em] text-[#8FAAB5] font-semibold">
                  Founding Annual
                </span>
                <span className="text-[11px] font-medium text-[#F4F2ED] bg-[#B77D69]/30 border border-[#B77D69]/50 px-2.5 py-1 rounded">
                  Save $200 annually
                </span>
              </div>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-[44px] font-semibold tracking-tight text-[#FFFFFF]">
                  $1,000
                </span>
                <span className="text-[14px] text-[#DFE7E8]/75">/ year</span>
              </div>
              <p className="mt-1 text-[12px] text-[#8FAAB5]">
                Effective rate of ~$83.33 / month billed annually
              </p>

              <div className="my-7 h-[1px] bg-[#F4F2ED]/12" />

              <ul className="space-y-3.5 text-[14px] text-[#DFE7E8]/90">
                {[
                  'All monthly plan benefits.',
                  'Annual founding membership.',
                  'A lower effective monthly cost.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-[#8FAAB5] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9">
              <Link
                to="/register/company"
                className="w-full py-3.5 text-[13.5px] font-medium rounded-[8px] bg-[#F4F2ED] text-[#27333A] hover:bg-[#FFFFFF] transition-all inline-flex items-center justify-center gap-2"
              >
                Choose annual membership
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Required explanatory note */}
        <p className="mt-8 max-w-3xl text-[13.5px] text-[#39454B]/85 leading-relaxed border-l-2 border-[#B77D69] pl-4">
          Companies are charged only after a clinician accepts their introduction request, according
          to the applicable subscription arrangement.
        </p>
      </div>
    </section>
  );
};
