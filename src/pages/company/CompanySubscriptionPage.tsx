import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CreditCard,
  Check,
  ShieldCheck,
  X,
  ArrowRight,
  Lock,
  AlertTriangle,
} from 'lucide-react';
import { CompanyShell } from './CompanyDashboardPage';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useMarketplace } from '../../context/MarketplaceContext';
import { SubscriptionPlan } from '../../types/marketplace';
import { formatDate } from '../../utils/formatters';

export const CompanySubscriptionPage: React.FC = () => {
  const {
    currentCompany,
    introRequests,
    activateSubscription,
    changeSubscriptionPlan,
    cancelSubscription,
  } = useMarketplace();

  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan>(
    currentCompany.subscriptionPlan || 'annual'
  );
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [justActivated, setJustActivated] = useState(false);

  const hasAcceptedIntro = introRequests.some(
    (r) => r.companyId === currentCompany.id && r.status === 'Accepted'
  );

  const handleConfirmDemoCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    activateSubscription(currentCompany.id, selectedPlan);
    setCheckoutOpen(false);
    setJustActivated(true);
  };

  return (
    <CompanyShell title="Subscription & Billing">
      <div className="max-w-4xl space-y-6">
        <div className="pb-6 border-b border-[#27333A]/10">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#617B86] font-semibold">
            FOUNDING COMPANY MEMBERSHIP
          </p>
          <h1 className="mt-1 font-sans text-[26px] font-semibold text-[#27333A]">
            Subscription management
          </h1>
          <p className="mt-1 text-[13.5px] text-[#39454B]/80">
            Companies are charged only after a clinician accepts an introduction request.
          </p>
        </div>

        {/* Success screen immediately after simulated checkout */}
        {justActivated && (
          <div className="rounded-[12px] border border-[#617B86]/40 bg-[#DFE7E8]/55 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                SUBSCRIPTION ACTIVE (DEMO)
              </p>
              <h2 className="mt-1 font-sans text-[19px] font-semibold text-[#27333A]">
                Founding membership confirmed for {currentCompany.name}.
              </h2>
              <p className="mt-1 text-[13.5px] text-[#39454B]">
                Next step: Complete the invention-specific NDA for your accepted introduction.
              </p>
            </div>
            <Link
              to="/company/agreements"
              className="btn-primary px-5 py-2.5 text-[13px] shrink-0"
            >
              Complete NDA now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}

        {/* Current Subscription Status Card */}
        {currentCompany.subscriptionStatus === 'active' ||
        currentCompany.subscriptionStatus === 'cancelled' ? (
          <div className="rounded-[12px] border border-[#27333A]/14 bg-[#FFFFFF] p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#27333A]/10">
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="font-sans text-[20px] font-semibold text-[#27333A]">
                    Founding {currentCompany.subscriptionPlan === 'annual' ? 'Annual' : 'Monthly'}{' '}
                    Membership
                  </h2>
                  <StatusBadge
                    status={
                      currentCompany.subscriptionStatus === 'active' ? 'Active' : 'Cancelled'
                    }
                    size="md"
                  />
                </div>
                <p className="mt-1 text-[13.5px] text-[#39454B]/80">
                  {currentCompany.subscriptionPlan === 'annual'
                    ? '$1,000 / year · Billed annually'
                    : '$100 / month · Billed monthly'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setConfirmCancel(false);
                  setPortalOpen(true);
                }}
                className="btn-primary px-5 py-2.5 text-[13px]"
              >
                Manage subscription
              </button>
            </div>

            <dl className="mt-6 grid sm:grid-cols-3 gap-6 text-[13.5px]">
              <div>
                <dt className="text-[#617B86] text-[12px]">Billing frequency</dt>
                <dd className="font-semibold text-[#27333A] mt-1 capitalize">
                  {currentCompany.subscriptionPlan || 'Monthly'}
                </dd>
              </div>
              <div>
                <dt className="text-[#617B86] text-[12px]">
                  {currentCompany.subscriptionStatus === 'cancelled'
                    ? 'Access ends on'
                    : 'Next renewal date'}
                </dt>
                <dd className="font-semibold text-[#27333A] mt-1">
                  {formatDate(currentCompany.nextRenewalDate)}
                </dd>
              </div>
              <div>
                <dt className="text-[#617B86] text-[12px]">Payment method (demo)</dt>
                <dd className="font-semibold text-[#27333A] mt-1 inline-flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-[#617B86]" />
                  Corporate Visa •••• {currentCompany.paymentMethodLast4 || '4242'}
                </dd>
              </div>
            </dl>
          </div>
        ) : (
          /* Inactive Subscription — Plan Selection (PRD 7.6) */
          <div className="space-y-5">
            {hasAcceptedIntro ? (
              <div className="rounded-[12px] border border-[#B77D69]/35 bg-[#FFFFFF] p-6">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#B77D69] font-semibold">
                  ACCEPTED INTRODUCTION READY
                </p>
                <h2 className="mt-1 font-sans text-[20px] font-semibold text-[#27333A]">
                  Your introduction has been accepted.
                </h2>
                <p className="mt-1.5 text-[13.5px] text-[#39454B]">
                  Activate a founding company subscription below to proceed to the
                  invention-specific NDA workflow.
                </p>
              </div>
            ) : (
              <div className="rounded-[12px] border border-[#27333A]/12 bg-[#DFE7E8]/45 p-5 text-[13.5px] text-[#39454B]">
                You are currently browsing free of charge. Subscriptions are only required once a
                clinician accepts your introduction request.
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-5">
              {[
                {
                  id: 'monthly' as SubscriptionPlan,
                  name: 'Founding Monthly',
                  price: '$100',
                  period: '/ month',
                  note: 'Flexible monthly billing',
                  features: [
                    'Access to anonymous invention listings',
                    'Request clinician introductions',
                    'Accepted introduction NDA & vault workflows',
                    'Customer portal management',
                  ],
                },
                {
                  id: 'annual' as SubscriptionPlan,
                  name: 'Founding Annual',
                  price: '$1,000',
                  period: '/ year',
                  note: 'Save $200 vs monthly (~$83.33/mo)',
                  features: [
                    'All monthly plan benefits',
                    'Annual founding membership',
                    'Lower effective monthly cost',
                  ],
                },
              ].map((plan) => {
                const isSelected = selectedPlan === plan.id;
                return (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`rounded-[12px] border p-6 cursor-pointer transition-all ${
                      isSelected
                        ? 'border-[#27333A] bg-[#FFFFFF] ring-1 ring-[#27333A]'
                        : 'border-[#27333A]/12 bg-[#FFFFFF]/70 hover:border-[#617B86]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] uppercase tracking-[0.14em] text-[#617B86] font-semibold">
                        {plan.name}
                      </span>
                      {plan.id === 'annual' && (
                        <span className="text-[11px] px-2 py-0.5 rounded bg-[#B77D69]/14 text-[#845242] font-medium">
                          Annual Savings
                        </span>
                      )}
                    </div>
                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="text-[36px] font-semibold text-[#27333A]">{plan.price}</span>
                      <span className="text-[13px] text-[#39454B]/75">{plan.period}</span>
                    </div>
                    <p className="text-[12px] text-[#617B86] mt-1">{plan.note}</p>
                    <ul className="mt-5 space-y-2 text-[13px] text-[#39454B]">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-[#617B86] mt-0.5 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="btn-primary px-6 py-3 text-[13.5px]"
              >
                Continue to demo checkout ({selectedPlan === 'annual' ? '$1,000/yr' : '$100/mo'})
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Stripe-Inspired Simulated Checkout Modal */}
      {checkoutOpen && (
        <div
          className="fixed inset-0 z-[80] bg-[#27333A]/60 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleConfirmDemoCheckout}
            className="bg-[#FFFFFF] rounded-[12px] border border-[#27333A]/15 max-w-2xl w-full overflow-hidden shadow-2xl grid md:grid-cols-12"
          >
            {/* Left Summary */}
            <div className="md:col-span-5 bg-[#27333A] text-[#F4F2ED] p-6 flex flex-col justify-between">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.16em] text-[#8FAAB5] font-semibold">
                  INVENDUE · DEMO CHECKOUT
                </p>
                <h3 className="mt-3 font-serif text-[24px] text-[#F4F2ED]">
                  Founding {selectedPlan === 'annual' ? 'Annual' : 'Monthly'}
                </h3>
                <p className="mt-2 text-[32px] font-semibold text-[#FFFFFF]">
                  {selectedPlan === 'annual' ? '$1,000.00' : '$100.00'}
                </p>
                <p className="text-[12px] text-[#DFE7E8]/70">
                  Billed {selectedPlan === 'annual' ? 'annually' : 'monthly'} · Cancel anytime
                </p>
                <div className="mt-6 pt-5 border-t border-[#F4F2ED]/12 space-y-2 text-[12px] text-[#DFE7E8]/85">
                  <div className="flex justify-between">
                    <span>Organization</span>
                    <span className="font-medium text-[#FFFFFF]">{currentCompany.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Due today (simulated)</span>
                    <span className="font-medium text-[#FFFFFF]">
                      {selectedPlan === 'annual' ? '$1,000.00' : '$100.00'}
                    </span>
                  </div>
                </div>
              </div>
              <p className="mt-6 text-[11px] text-[#DFE7E8]/60 flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5" />
                Demo only · No real Stripe charge occurs
              </p>
            </div>

            {/* Right Simulated Card Form */}
            <div className="md:col-span-7 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-sans text-[15px] font-semibold text-[#27333A]">
                  Simulated payment details
                </h4>
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  className="p-1 text-[#39454B]/65 hover:text-[#27333A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="rounded-[8px] border border-[#B77D69]/30 bg-[#B77D69]/8 px-3.5 py-2.5 text-[11.5px] text-[#845242]">
                Demo payment simulation — placeholder card values are pre-filled. Do not enter real
                payment card numbers.
              </div>

              <div>
                <label className="block text-[11.5px] font-medium text-[#27333A] mb-1">
                  Cardholder / Corporate Billing Contact
                </label>
                <input
                  type="text"
                  defaultValue={currentCompany.contactName}
                  readOnly
                  className="w-full rounded-[7px] border border-[#27333A]/18 bg-[#F4F2ED]/50 px-3 py-2 text-[13px]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-medium text-[#27333A] mb-1">
                  Test Card Number (Stripe test placeholder)
                </label>
                <input
                  type="text"
                  defaultValue="4242 •••• •••• 4242"
                  readOnly
                  className="w-full rounded-[7px] border border-[#27333A]/18 bg-[#F4F2ED]/50 px-3 py-2 text-[13px] font-mono"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11.5px] font-medium text-[#27333A] mb-1">
                    Expiry
                  </label>
                  <input
                    type="text"
                    defaultValue="04 / 29"
                    readOnly
                    className="w-full rounded-[7px] border border-[#27333A]/18 bg-[#F4F2ED]/50 px-3 py-2 text-[13px] font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11.5px] font-medium text-[#27333A] mb-1">
                    CVC
                  </label>
                  <input
                    type="text"
                    defaultValue="424"
                    readOnly
                    className="w-full rounded-[7px] border border-[#27333A]/18 bg-[#F4F2ED]/50 px-3 py-2 text-[13px] font-mono"
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary w-full py-3 text-[13.5px] mt-2">
                Confirm demo subscription
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Stripe Customer Portal-Inspired Modal (PRD 7.9) */}
      {portalOpen && (
        <div
          className="fixed inset-0 z-[80] bg-[#27333A]/60 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#FFFFFF] rounded-[12px] border border-[#27333A]/15 max-w-lg w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-start justify-between pb-4 border-b border-[#27333A]/10">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.16em] text-[#617B86] font-semibold">
                  BILLING PORTAL (SIMULATED)
                </p>
                <h3 className="mt-1 font-sans text-[18px] font-semibold text-[#27333A]">
                  Manage {currentCompany.name} membership
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPortalOpen(false)}
                className="p-1 text-[#39454B]/65 hover:text-[#27333A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-[12.5px] font-semibold text-[#27333A]">Change billing plan</p>
              <div className="grid grid-cols-2 gap-3">
                {(['monthly', 'annual'] as SubscriptionPlan[]).map((p) => {
                  const current =
                    currentCompany.subscriptionPlan === p &&
                    currentCompany.subscriptionStatus === 'active';
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => {
                        changeSubscriptionPlan(currentCompany.id, p);
                        setPortalOpen(false);
                      }}
                      className={`p-3.5 rounded-[8px] border text-left transition-all ${
                        current
                          ? 'border-[#27333A] bg-[#DFE7E8]/45'
                          : 'border-[#27333A]/15 hover:border-[#617B86]'
                      }`}
                    >
                      <p className="text-[13px] font-semibold text-[#27333A] capitalize">
                        Founding {p}
                      </p>
                      <p className="text-[12px] text-[#617B86] mt-0.5">
                        {p === 'annual' ? '$1,000 / year' : '$100 / month'}
                      </p>
                      {current && (
                        <span className="inline-block mt-1.5 text-[10.5px] font-medium text-[#27333A]">
                          Current plan
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {currentCompany.subscriptionStatus === 'active' && (
              <div className="pt-4 border-t border-[#27333A]/10">
                {!confirmCancel ? (
                  <button
                    type="button"
                    onClick={() => setConfirmCancel(true)}
                    className="text-[13px] font-medium text-[#B77D69] hover:text-[#27333A]"
                  >
                    Cancel subscription
                  </button>
                ) : (
                  <div className="rounded-[8px] border border-[#B77D69]/35 bg-[#B77D69]/8 p-4 space-y-3">
                    <div className="flex items-start gap-2.5 text-[12.5px] text-[#27333A]">
                      <AlertTriangle className="h-4 w-4 text-[#B77D69] shrink-0 mt-0.5" />
                      <span>
                        Confirm cancellation? Renewal will stop at the end of the current simulated
                        billing cycle. Existing NDA obligations remain in effect.
                      </span>
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmCancel(false)}
                        className="btn-secondary px-3 py-1.5 text-[12px]"
                      >
                        Keep active
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          cancelSubscription(currentCompany.id);
                          setPortalOpen(false);
                        }}
                        className="px-3.5 py-1.5 rounded-[7px] bg-[#27333A] text-[#F4F2ED] text-[12px] font-medium"
                      >
                        Confirm cancellation
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="pt-2 flex items-center gap-2 text-[11.5px] text-[#617B86]">
              <ShieldCheck className="h-4 w-4" />
              All billing changes in this portal are local demo simulations.
            </div>
          </div>
        </div>
      )}
    </CompanyShell>
  );
};
