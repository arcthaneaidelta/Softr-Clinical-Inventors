import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Upload,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Edit3,
} from 'lucide-react';
import { PublicNavbar } from '../../components/public/PublicNavbar';
import { PublicFooter } from '../../components/public/PublicFooter';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useMarketplace } from '../../context/MarketplaceContext';
import { ClinicianRoleType } from '../../types/marketplace';
import { MEDICAL_SPECIALTIES } from '../../data/mockData';

const ROLES: ClinicianRoleType[] = [
  'Physician',
  'Nurse',
  'Physician Assistant',
  'Nurse Practitioner',
  'CRNA',
  'Paramedic',
  'EMT',
];

export const ClinicianRegisterPage: React.FC = () => {
  const { registerClinician, switchAccount } = useMarketplace();
  const navigate = useNavigate();

  const [step, setStep] = useState<number>(1);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    role: 'Physician' as ClinicianRoleType,
    specialty: 'Anesthesiology',
    licenseNumber: '',
    licensingState: 'Massachusetts',
    yearsExperience: '10',
    employer: '',
    licenseDoc: 'State_Medical_License_2027.pdf',
    credentialDoc: 'Board_Certification_Summary.pdf',
    supportingDoc: '',
    acceptTerms: false,
    acceptPrivacy: false,
    acceptPlatform: false,
  });

  const [error, setError] = useState('');

  const handleNext = () => {
    setError('');
    if (step === 1) {
      if (!form.fullName.trim() || !form.email.trim() || !form.password.trim()) {
        setError('Please complete your full name, email address, and password to continue.');
        return;
      }
    }
    if (step === 2) {
      if (!form.licenseNumber.trim() || !form.licensingState.trim()) {
        setError('Please provide your license number and licensing state or jurisdiction.');
        return;
      }
    }
    if (step === 4) {
      if (!form.acceptTerms || !form.acceptPrivacy || !form.acceptPlatform) {
        setError('All three platform agreements must be accepted before submission.');
        return;
      }
    }
    setStep((s) => Math.min(5, s + 1));
  };

  const handleSubmit = () => {
    const docs = [
      {
        name: form.licenseDoc || 'License_Document.pdf',
        type: 'State License Document',
        size: '1.3 MB',
        uploadedAt: new Date().toISOString().slice(0, 10),
      },
      {
        name: form.credentialDoc || 'Credential_Document.pdf',
        type: 'Professional Credential',
        size: '940 KB',
        uploadedAt: new Date().toISOString().slice(0, 10),
      },
    ];
    if (form.supportingDoc) {
      docs.push({
        name: form.supportingDoc,
        type: 'Additional Supporting Document',
        size: '1.1 MB',
        uploadedAt: new Date().toISOString().slice(0, 10),
      });
    }

    registerClinician({
      fullName: form.fullName.trim(),
      titlePrefix: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || '+1 (555) 010-2027',
      role: form.role,
      specialty: form.specialty,
      licenseNumber: form.licenseNumber.trim(),
      licensingState: form.licensingState.trim(),
      yearsExperience: Number(form.yearsExperience) || 5,
      employer: form.employer.trim() || 'Independent Clinical Practice',
      documents: docs,
    });
    setSubmitted(true);
  };

  const stepLabels = [
    'Personal details',
    'Professional info',
    'Verification docs',
    'Legal acceptance',
    'Review',
  ];

  return (
    <div className="min-h-screen bg-[#F4F2ED] flex flex-col">
      <PublicNavbar />

      <main className="flex-1 pt-32 pb-24 max-w-3xl w-full mx-auto px-5 sm:px-8">
        {submitted ? (
          <div className="rounded-[12px] border border-[#27333A]/14 bg-[#FFFFFF] p-8 sm:p-12 text-center">
            <div className="mx-auto h-14 w-14 rounded-full bg-[#DFE7E8] flex items-center justify-center">
              <CheckCircle2 className="h-7 w-7 text-[#617B86]" />
            </div>
            <div className="mt-5">
              <StatusBadge status="Pending verification" size="md" />
            </div>
            <h1 className="mt-4 font-serif text-[32px] sm:text-[38px] text-[#27333A]">
              Your application is with our review team.
            </h1>
            <p className="mt-3 text-[15px] text-[#39454B] max-w-lg mx-auto leading-relaxed">
              Your professional credentials are being reviewed before your inventions can be listed.
              In this interactive demo, you can switch to the Admin portal right now to approve your
              new application.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  switchAccount('admin-invendue');
                  navigate('/admin/verification');
                }}
                className="btn-primary px-5 py-3 text-[13.5px]"
              >
                Review in Admin Verification
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  switchAccount('clinician-morgan');
                  navigate('/clinician/dashboard');
                }}
                className="btn-secondary px-5 py-3 text-[13.5px]"
              >
                Explore Clinician Dashboard (Dr. Morgan)
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-[12px] border border-[#27333A]/14 bg-[#FFFFFF] p-6 sm:p-10">
            <div className="pb-6 border-b border-[#27333A]/10">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#617B86] font-semibold">
                CLINICIAN INVENTOR REGISTRATION · STEP {step} OF 5
              </p>
              <h1 className="mt-2 font-serif text-[30px] sm:text-[36px] text-[#27333A]">
                Apply for a verified clinician account
              </h1>
              <p className="mt-1.5 text-[13.5px] text-[#39454B]">
                Credentials are verified privately to maintain trust across the marketplace. Your
                name and employer remain confidential on invention listings.
              </p>

              {/* Progress stepper */}
              <div className="mt-6 grid grid-cols-5 gap-2">
                {stepLabels.map((label, i) => {
                  const idx = i + 1;
                  return (
                    <div key={label} className="space-y-1.5">
                      <div
                        className={`h-1 rounded-full transition-colors ${
                          idx <= step ? 'bg-[#617B86]' : 'bg-[#E6E0D6]'
                        }`}
                      />
                      <p
                        className={`text-[11px] hidden sm:block truncate ${
                          idx === step ? 'text-[#27333A] font-semibold' : 'text-[#39454B]/60'
                        }`}
                      >
                        {idx}. {label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {error && (
              <div className="mt-5 rounded-[8px] border border-[#B77D69]/35 bg-[#B77D69]/10 px-4 py-3 text-[13px] text-[#845242]">
                {error}
              </div>
            )}

            <div className="mt-6">
              {step === 1 && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                      Full name *
                    </label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g. Dr. Elena Vance"
                      className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                      Email address *
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="elena.vance@hospital.org"
                      className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                      Phone number
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+1 (617) 555-0199"
                      className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                      Password (simulated) *
                    </label>
                    <input
                      type="password"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      placeholder="Create a passphrase"
                      className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                      Professional role *
                    </label>
                    <select
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value as ClinicianRoleType })}
                      className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] bg-[#FFFFFF] focus:border-[#617B86] focus:outline-none"
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                      Medical specialty *
                    </label>
                    <select
                      value={form.specialty}
                      onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                      className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] bg-[#FFFFFF] focus:border-[#617B86] focus:outline-none"
                    >
                      {MEDICAL_SPECIALTIES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                      License number *
                    </label>
                    <input
                      type="text"
                      value={form.licenseNumber}
                      onChange={(e) => setForm({ ...form, licenseNumber: e.target.value })}
                      placeholder="e.g. MA-MD-304821"
                      className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                      Licensing state or jurisdiction *
                    </label>
                    <input
                      type="text"
                      value={form.licensingState}
                      onChange={(e) => setForm({ ...form, licensingState: e.target.value })}
                      placeholder="Massachusetts"
                      className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                      Years of professional experience
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={60}
                      value={form.yearsExperience}
                      onChange={(e) => setForm({ ...form, yearsExperience: e.target.value })}
                      className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#27333A] mb-1.5">
                      Employer information (kept confidential)
                    </label>
                    <input
                      type="text"
                      value={form.employer}
                      onChange={(e) => setForm({ ...form, employer: e.target.value })}
                      placeholder="Hospital or clinical group"
                      className="w-full rounded-[8px] border border-[#27333A]/20 px-3.5 py-2.5 text-[14px] focus:border-[#617B86] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <p className="text-[13px] text-[#39454B]">
                    Select simulated verification documents below. No real license files are
                    transmitted or stored externally in this frontend demonstration.
                  </p>
                  {[
                    {
                      key: 'licenseDoc' as const,
                      title: 'License document upload *',
                      hint: 'Active state or national medical license (PDF, JPG, PNG)',
                    },
                    {
                      key: 'credentialDoc' as const,
                      title: 'Credential document upload *',
                      hint: 'Board certification, institutional ID, or registry verification',
                    },
                    {
                      key: 'supportingDoc' as const,
                      title: 'Additional supporting document (optional)',
                      hint: 'CV, fellowship certificate, or secondary license',
                    },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="rounded-[10px] border border-dashed border-[#27333A]/22 bg-[#F4F2ED]/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-start gap-3">
                        <FileText className="h-5 w-5 text-[#617B86] mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[13.5px] font-semibold text-[#27333A]">{item.title}</p>
                          <p className="text-[12px] text-[#39454B]/75">{item.hint}</p>
                          {form[item.key] && (
                            <p className="mt-1 text-[12px] font-medium text-[#617B86]">
                              Selected: {form[item.key]}
                            </p>
                          )}
                        </div>
                      </div>
                      <label className="btn-secondary px-3.5 py-2 text-[12px] cursor-pointer shrink-0">
                        <Upload className="h-3.5 w-3.5" />
                        Choose file
                        <input
                          type="file"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) setForm({ ...form, [item.key]: f.name });
                          }}
                        />
                      </label>
                    </div>
                  ))}
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <div className="rounded-[8px] border border-[#27333A]/12 bg-[#F4F2ED]/60 p-4 flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 text-[#617B86] shrink-0 mt-0.5" />
                    <p className="text-[12.5px] text-[#39454B] leading-relaxed">
                      Acceptance timestamps are recorded in the Admin Legal Acceptance log using
                      illustrative demo legal documents (v1.0-demo).
                    </p>
                  </div>

                  {[
                    {
                      key: 'acceptTerms' as const,
                      label: 'I accept the illustrative Terms and Conditions (v1.0-demo)',
                      link: '/terms',
                    },
                    {
                      key: 'acceptPrivacy' as const,
                      label: 'I accept the illustrative Privacy & Confidentiality Policy (v1.0-demo)',
                      link: '/privacy',
                    },
                    {
                      key: 'acceptPlatform' as const,
                      label:
                        'I confirm that I am submitting accurate clinician credentials and understand this is a frontend demonstration.',
                    },
                  ].map((cb) => (
                    <label
                      key={cb.key}
                      className="flex items-start gap-3 p-4 rounded-[8px] border border-[#27333A]/12 bg-[#FFFFFF] cursor-pointer hover:border-[#617B86]"
                    >
                      <input
                        type="checkbox"
                        checked={form[cb.key]}
                        onChange={(e) => setForm({ ...form, [cb.key]: e.target.checked })}
                        className="mt-1 h-4 w-4 accent-[#27333A]"
                      />
                      <span className="text-[13.5px] text-[#27333A] leading-relaxed">
                        {cb.label}{' '}
                        {cb.link && (
                          <Link
                            to={cb.link}
                            target="_blank"
                            className="text-[#617B86] underline ml-1"
                          >
                            Read document
                          </Link>
                        )}
                      </span>
                    </label>
                  ))}
                </div>
              )}

              {step === 5 && (
                <div className="space-y-5">
                  <div className="rounded-[10px] border border-[#27333A]/12 bg-[#F4F2ED]/50 p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-[14px] font-semibold text-[#27333A]">
                        Personal &amp; Professional Summary
                      </h2>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-[12px] text-[#617B86] hover:text-[#27333A] inline-flex items-center gap-1"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        Edit details
                      </button>
                    </div>
                    <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-[13px]">
                      <div>
                        <dt className="text-[#617B86]">Full name</dt>
                        <dd className="font-medium text-[#27333A]">{form.fullName}</dd>
                      </div>
                      <div>
                        <dt className="text-[#617B86]">Email</dt>
                        <dd className="font-medium text-[#27333A]">{form.email}</dd>
                      </div>
                      <div>
                        <dt className="text-[#617B86]">Role &amp; Specialty</dt>
                        <dd className="font-medium text-[#27333A]">
                          {form.role} · {form.specialty}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#617B86]">License</dt>
                        <dd className="font-medium text-[#27333A]">
                          {form.licenseNumber} ({form.licensingState})
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#617B86]">Experience</dt>
                        <dd className="font-medium text-[#27333A]">
                          {form.yearsExperience} years
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#617B86]">Employer</dt>
                        <dd className="font-medium text-[#27333A]">
                          {form.employer || 'Not specified'}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="rounded-[10px] border border-[#27333A]/12 bg-[#FFFFFF] p-5 text-[13px]">
                    <p className="font-semibold text-[#27333A] mb-2">Verification Documents</p>
                    <ul className="space-y-1 text-[#39454B]">
                      <li>• {form.licenseDoc}</li>
                      <li>• {form.credentialDoc}</li>
                      {form.supportingDoc && <li>• {form.supportingDoc}</li>}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Footer actions */}
            <div className="mt-8 pt-6 border-t border-[#27333A]/10 flex items-center justify-between gap-4">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setStep((s) => s - 1);
                  }}
                  className="btn-secondary px-4 py-2.5 text-[13px]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
              ) : (
                <Link to="/login" className="text-[13px] text-[#617B86] hover:text-[#27333A]">
                  Already registered? Sign in
                </Link>
              )}

              {step < 5 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-primary px-5 py-2.5 text-[13.5px]"
                >
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="btn-primary px-6 py-2.5 text-[13.5px]"
                >
                  Submit application for review
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </main>

      <PublicFooter />
    </div>
  );
};
