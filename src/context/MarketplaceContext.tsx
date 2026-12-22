import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  AccountId,
  ActivityLogEntry,
  AppNotification,
  ClinicianProfile,
  CompanyProfile,
  ConfidentialFile,
  DemoAccount,
  FileReleaseRecord,
  Invention,
  InventionStatus,
  IntroductionRequest,
  LegalAcceptanceRecord,
  NdaAgreement,
  SubscriptionPlan,
  VerificationStatus,
} from '../types/marketplace';
import {
  DEMO_ACCOUNTS,
  INITIAL_ACTIVITY_LOGS,
  INITIAL_CLINICIANS,
  INITIAL_COMPANIES,
  INITIAL_CONFIDENTIAL_FILES,
  INITIAL_FILE_RELEASES,
  INITIAL_INTRO_REQUESTS,
  INITIAL_INVENTIONS,
  INITIAL_LEGAL_ACCEPTANCES,
  INITIAL_NOTIFICATIONS,
  INITIAL_NDAS,
} from '../data/mockData';

const STORAGE_KEY = 'invendue_demo_state_v1';

interface PersistedState {
  activeAccountId: AccountId;
  clinicians: ClinicianProfile[];
  companies: CompanyProfile[];
  inventions: Invention[];
  files: ConfidentialFile[];
  introRequests: IntroductionRequest[];
  ndas: NdaAgreement[];
  fileReleases: FileReleaseRecord[];
  activityLogs: ActivityLogEntry[];
  legalAcceptances: LegalAcceptanceRecord[];
  notifications: AppNotification[];
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: 'default' | 'success' | 'warning';
}

interface MarketplaceContextValue extends PersistedState {
  demoAccounts: DemoAccount[];
  activeAccount: DemoAccount;
  currentClinician: ClinicianProfile;
  currentCompany: CompanyProfile;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  pushToast: (title: string, description?: string, tone?: ToastMessage['tone']) => void;
  switchAccount: (accountId: AccountId) => void;
  resetDemoData: () => void;

  // Registration
  registerClinician: (
    data: Omit<ClinicianProfile, 'id' | 'verificationStatus' | 'submittedAt' | 'initials'>
  ) => ClinicianProfile;
  registerCompany: (
    data: Omit<
      CompanyProfile,
      'id' | 'registeredAt' | 'subscriptionStatus' | 'savedInventionIds' | 'initials'
    >
  ) => CompanyProfile;

  // Clinician
  createInvention: (
    data: Omit<Invention, 'id' | 'submittedAt'>,
    uploadedFiles: Omit<ConfidentialFile, 'id' | 'inventionId' | 'uploadedAt'>[]
  ) => Invention;
  updateInvention: (inventionId: string, patch: Partial<Invention>) => void;
  uploadConfidentialFile: (
    inventionId: string,
    file: Omit<ConfidentialFile, 'id' | 'inventionId' | 'uploadedAt'>
  ) => ConfidentialFile;
  respondToIntroRequest: (
    requestId: string,
    decision: 'Accepted' | 'Declined',
    declineReason?: string
  ) => void;
  releaseFilesToCompany: (
    inventionId: string,
    companyId: string,
    fileIds: string[],
    stageNote: string
  ) => { ok: boolean; reason?: string };
  revokeFileAccess: (releaseId: string) => void;

  // Shared NDA
  signNda: (ndaId: string, side: 'clinician' | 'company', signatureName: string) => void;

  // Company
  toggleSaveInvention: (companyId: string, inventionId: string) => void;
  requestIntroduction: (inventionId: string, companyId: string, message: string) => IntroductionRequest;
  activateSubscription: (companyId: string, plan: SubscriptionPlan) => void;
  changeSubscriptionPlan: (companyId: string, plan: SubscriptionPlan) => void;
  cancelSubscription: (companyId: string) => void;
  recordFileInteraction: (
    companyId: string,
    fileId: string,
    action: 'File viewed' | 'File downloaded'
  ) => boolean;

  // Admin
  updateClinicianVerification: (
    clinicianId: string,
    status: VerificationStatus,
    reviewNotes: string
  ) => void;
  updateInventionStatus: (
    inventionId: string,
    status: InventionStatus,
    adminReviewNotes: string
  ) => void;

  // Queries & permissions
  canCompanyAccessFile: (companyId: string, fileId: string) => boolean;
  getCompanyReleasedFiles: (companyId: string, inventionId: string) => FileReleaseRecord[];
  getNdaForPair: (inventionId: string, companyId: string) => NdaAgreement | undefined;
  getIntroForPair: (inventionId: string, companyId: string) => IntroductionRequest | undefined;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (accountId: AccountId) => void;
}

function getDefaultState(): PersistedState {
  return {
    activeAccountId: 'clinician-morgan',
    clinicians: INITIAL_CLINICIANS,
    companies: INITIAL_COMPANIES,
    inventions: INITIAL_INVENTIONS,
    files: INITIAL_CONFIDENTIAL_FILES,
    introRequests: INITIAL_INTRO_REQUESTS,
    ndas: INITIAL_NDAS,
    fileReleases: INITIAL_FILE_RELEASES,
    activityLogs: INITIAL_ACTIVITY_LOGS,
    legalAcceptances: INITIAL_LEGAL_ACCEPTANCES,
    notifications: INITIAL_NOTIFICATIONS,
  };
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    if (!parsed.inventions || !parsed.clinicians || !parsed.companies) {
      return getDefaultState();
    }
    return { ...getDefaultState(), ...parsed };
  } catch {
    return getDefaultState();
  }
}

function makeInitials(name: string): string {
  const cleaned = name.replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.)\s+/i, '').trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

function accountForCompany(companyId: string): AccountId | null {
  if (companyId === 'comp-1') return 'company-medaxis';
  if (companyId === 'comp-2') return 'company-novamed';
  return null;
}

const MarketplaceContext = createContext<MarketplaceContextValue | null>(null);

export const MarketplaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, description?: string, tone: ToastMessage['tone'] = 'default') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4600);
    },
    []
  );

  const switchAccount = useCallback(
    (accountId: AccountId) => {
      setState((prev) => ({ ...prev, activeAccountId: accountId }));
      const acc = DEMO_ACCOUNTS.find((a) => a.id === accountId);
      if (acc) {
        pushToast(`Switched demo account to ${acc.label}`, acc.sublabel);
      }
    },
    [pushToast]
  );

  const resetDemoData = useCallback(() => {
    const fresh = getDefaultState();
    setState(fresh);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    pushToast('Demo marketplace reset', 'All records restored to the initial Invendue demonstration state.');
  }, [pushToast]);

  const registerClinician = useCallback(
    (data: Omit<ClinicianProfile, 'id' | 'verificationStatus' | 'submittedAt' | 'initials'>) => {
      const now = new Date().toISOString();
      const newClinician: ClinicianProfile = {
        ...data,
        id: `clin-${Date.now()}`,
        verificationStatus: 'Pending verification',
        submittedAt: now,
        initials: makeInitials(data.fullName),
      };

      setState((prev) => ({
        ...prev,
        clinicians: [newClinician, ...prev.clinicians],
        legalAcceptances: [
          {
            id: `leg-${Date.now()}-1`,
            userId: newClinician.id,
            userName: newClinician.fullName,
            userRole: 'clinician',
            documentName: 'Terms of Service (Illustrative Demo)',
            version: 'v1.0-demo',
            acceptedAt: now,
            status: 'Accepted',
          },
          {
            id: `leg-${Date.now()}-2`,
            userId: newClinician.id,
            userName: newClinician.fullName,
            userRole: 'clinician',
            documentName: 'Privacy & Confidentiality Framework (Illustrative Demo)',
            version: 'v1.0-demo',
            acceptedAt: now,
            status: 'Accepted',
          },
          ...prev.legalAcceptances,
        ],
        notifications: [
          {
            id: `not-${Date.now()}`,
            targetAccountId: 'admin-invendue',
            title: 'New clinician registration needs review',
            message: `${newClinician.fullName} (${newClinician.role} · ${newClinician.specialty}) submitted credentials.`,
            createdAt: now,
            read: false,
            linkTo: '/admin/verification',
            category: 'verification',
          },
          ...prev.notifications,
        ],
      }));

      pushToast('Application submitted for review', 'Your credentials are now queued in the Admin verification view.', 'success');
      return newClinician;
    },
    [pushToast]
  );

  const registerCompany = useCallback(
    (
      data: Omit<
        CompanyProfile,
        'id' | 'registeredAt' | 'subscriptionStatus' | 'savedInventionIds' | 'initials'
      >
    ) => {
      const now = new Date().toISOString();
      const newCompany: CompanyProfile = {
        ...data,
        id: `comp-${Date.now()}`,
        registeredAt: now,
        subscriptionStatus: 'inactive',
        savedInventionIds: [],
        initials: makeInitials(data.name),
      };

      setState((prev) => ({
        ...prev,
        companies: [newCompany, ...prev.companies],
        legalAcceptances: [
          {
            id: `leg-${Date.now()}`,
            userId: newCompany.id,
            userName: `${newCompany.name} (${newCompany.contactName})`,
            userRole: 'company',
            documentName: 'Company Marketplace Terms (Illustrative Demo)',
            version: 'v1.0-demo',
            acceptedAt: now,
            status: 'Accepted',
          },
          ...prev.legalAcceptances,
        ],
        notifications: [
          {
            id: `not-${Date.now()}`,
            targetAccountId: 'admin-invendue',
            title: 'A new company has registered',
            message: `${newCompany.name} (${newCompany.companyType}) joined the discovery marketplace.`,
            createdAt: now,
            read: false,
            linkTo: '/admin/companies',
            category: 'admin',
          },
          ...prev.notifications,
        ],
      }));

      pushToast('Company profile created', `${newCompany.name} is ready to browse anonymous listings.`, 'success');
      return newCompany;
    },
    [pushToast]
  );

  const createInvention = useCallback(
    (
      data: Omit<Invention, 'id' | 'submittedAt'>,
      uploadedFiles: Omit<ConfidentialFile, 'id' | 'inventionId' | 'uploadedAt'>[]
    ) => {
      const now = new Date().toISOString();
      const dateShort = now.slice(0, 10);
      const inventionId = `inv-${Date.now()}`;
      const newInv: Invention = {
        ...data,
        id: inventionId,
        submittedAt: dateShort,
      };

      const createdFiles: ConfidentialFile[] = uploadedFiles.map((f, i) => ({
        ...f,
        id: `file-${Date.now()}-${i}`,
        inventionId,
        uploadedAt: dateShort,
      }));

      setState((prev) => {
        const clinician = prev.clinicians.find((c) => c.id === data.clinicianId);
        const uploadLogs: ActivityLogEntry[] = createdFiles.map((cf, i) => ({
          id: `act-${Date.now()}-${i}`,
          timestamp: now,
          companyName: 'Vault Upload',
          inventionId,
          inventionTitle: newInv.title,
          fileId: cf.id,
          fileName: cf.name,
          activity: 'File uploaded',
          actorName: clinician?.fullName ?? 'Clinician Inventor',
          actorRole: 'clinician',
          details: `Uploaded ${cf.sizeLabel} (${cf.format}) to private confidential vault.`,
        }));

        return {
          ...prev,
          inventions: [newInv, ...prev.inventions],
          files: [...createdFiles, ...prev.files],
          activityLogs: [...uploadLogs, ...prev.activityLogs],
          notifications: [
            {
              id: `not-${Date.now()}`,
              targetAccountId: 'admin-invendue',
              title: 'New invention awaiting approval',
              message: `${newInv.title} submitted for anonymous listing review.`,
              createdAt: now,
              read: false,
              linkTo: '/admin/inventions',
              category: 'admin',
            },
            ...prev.notifications,
          ],
        };
      });

      pushToast(
        'Invention submitted for review',
        `${newInv.title} is now queued in Admin -> Inventions for marketplace approval.`,
        'success'
      );
      return newInv;
    },
    [pushToast]
  );

  const updateInvention = useCallback(
    (inventionId: string, patch: Partial<Invention>) => {
      setState((prev) => ({
        ...prev,
        inventions: prev.inventions.map((inv) => (inv.id === inventionId ? { ...inv, ...patch } : inv)),
      }));
      pushToast('Invention updated', 'Listing changes have been saved to the workspace.');
    },
    [pushToast]
  );

  const uploadConfidentialFile = useCallback(
    (inventionId: string, file: Omit<ConfidentialFile, 'id' | 'inventionId' | 'uploadedAt'>) => {
      const now = new Date().toISOString();
      const newFile: ConfidentialFile = {
        ...file,
        id: `file-${Date.now()}`,
        inventionId,
        uploadedAt: now.slice(0, 10),
      };

      setState((prev) => {
        const inv = prev.inventions.find((i) => i.id === inventionId);
        const clin = prev.clinicians.find((c) => c.id === inv?.clinicianId);
        const logEntry: ActivityLogEntry = {
          id: `act-${Date.now()}`,
          timestamp: now,
          companyName: 'Vault Upload',
          inventionId,
          inventionTitle: inv?.title ?? 'Invention',
          fileId: newFile.id,
          fileName: newFile.name,
          activity: 'File uploaded',
          actorName: clin?.fullName ?? 'Dr. Olivia Morgan',
          actorRole: 'clinician',
          details: `Added ${newFile.sizeLabel} (${newFile.format}) to private vault. Access remains locked to all companies until explicitly released.`,
        };

        return {
          ...prev,
          files: [newFile, ...prev.files],
          activityLogs: [logEntry, ...prev.activityLogs],
        };
      });

      pushToast('File added to confidential vault', `${newFile.name} is encrypted-at-rest (simulated) and locked by default.`, 'success');
      return newFile;
    },
    [pushToast]
  );

  const respondToIntroRequest = useCallback(
    (requestId: string, decision: 'Accepted' | 'Declined', declineReason?: string) => {
      const now = new Date().toISOString();
      setState((prev) => {
        const req = prev.introRequests.find((r) => r.id === requestId);
        if (!req) return prev;
        const inv = prev.inventions.find((i) => i.id === req.inventionId);
        const comp = prev.companies.find((c) => c.id === req.companyId);
        const clin = prev.clinicians.find((c) => c.id === req.clinicianId);

        const updatedReqs = prev.introRequests.map((r) =>
          r.id === requestId ? { ...r, status: decision, respondedAt: now, declineReason } : r
        );

        let updatedNdas = prev.ndas;
        if (decision === 'Accepted') {
          const existingNda = prev.ndas.find(
            (n) => n.inventionId === req.inventionId && n.companyId === req.companyId
          );
          if (!existingNda) {
            const subActive = comp?.subscriptionStatus === 'active';
            const newNda: NdaAgreement = {
              id: `nda-${Date.now()}`,
              inventionId: req.inventionId,
              clinicianId: req.clinicianId,
              companyId: req.companyId,
              introRequestId: req.id,
              status: subActive ? 'Awaiting clinician signature' : 'Not initiated',
              initiatedAt: now,
              clinicianSigned: false,
              companySigned: false,
              documentVersion: 'Invendue Mutual NDA v1.2 (Demo)',
            };
            updatedNdas = [newNda, ...prev.ndas];
          }
        }

        const logEntry: ActivityLogEntry = {
          id: `act-${Date.now()}`,
          timestamp: now,
          companyId: req.companyId,
          companyName: comp?.name ?? 'Company',
          inventionId: req.inventionId,
          inventionTitle: inv?.title ?? 'Invention',
          fileName: 'Introduction Workflow',
          activity: decision === 'Accepted' ? 'Introduction accepted' : 'Introduction declined',
          actorName: clin?.fullName ?? 'Clinician Inventor',
          actorRole: 'clinician',
          details:
            decision === 'Accepted'
              ? 'Clinician accepted introduction. Confidential files remain locked until subscription and mutual NDA completion.'
              : `Clinician declined introduction.${declineReason ? ` Note: ${declineReason}` : ''}`,
        };

        const targetCompAccount = accountForCompany(req.companyId);
        const newNotifications = [...prev.notifications];
        if (targetCompAccount) {
          newNotifications.unshift({
            id: `not-${Date.now()}`,
            targetAccountId: targetCompAccount,
            title:
              decision === 'Accepted'
                ? 'Your introduction request was accepted'
                : 'Introduction request declined',
            message:
              decision === 'Accepted'
                ? `The inventor of ${inv?.title ?? 'this invention'} accepted your request. ${
                    comp?.subscriptionStatus === 'active'
                      ? 'Proceed to the invention-specific NDA.'
                      : 'Activate a founding subscription to initiate the NDA.'
                  }`
                : `The inventor elected not to move forward on ${inv?.title ?? 'this invention'} at this time.`,
            createdAt: now,
            read: false,
            linkTo:
              decision === 'Accepted'
                ? comp?.subscriptionStatus === 'active'
                  ? '/company/agreements'
                  : '/company/subscription'
                : '/company/requests',
            category: 'introduction',
          });
        }

        return {
          ...prev,
          introRequests: updatedReqs,
          ndas: updatedNdas,
          activityLogs: [logEntry, ...prev.activityLogs],
          notifications: newNotifications,
        };
      });

      if (decision === 'Accepted') {
        pushToast(
          'Introduction accepted',
          'No confidential files were unlocked. Next step: mutual invention-specific NDA.',
          'success'
        );
      } else {
        pushToast('Introduction declined', 'The company has been respectfully notified and no charge applies.');
      }
    },
    [pushToast]
  );

  const signNda = useCallback(
    (ndaId: string, side: 'clinician' | 'company', signatureName: string) => {
      const now = new Date().toISOString();
      setState((prev) => {
        const nda = prev.ndas.find((n) => n.id === ndaId);
        if (!nda) return prev;
        const inv = prev.inventions.find((i) => i.id === nda.inventionId);
        const comp = prev.companies.find((c) => c.id === nda.companyId);
        const clin = prev.clinicians.find((c) => c.id === nda.clinicianId);

        const clinicianSigned = side === 'clinician' ? true : nda.clinicianSigned;
        const companySigned = side === 'company' ? true : nda.companySigned;
        const bothSigned = clinicianSigned && companySigned;

        const nextStatus: NdaAgreement['status'] = bothSigned
          ? 'Fully signed'
          : clinicianSigned
            ? 'Awaiting company signature'
            : 'Awaiting clinician signature';

        const updatedNda: NdaAgreement = {
          ...nda,
          clinicianSigned,
          clinicianSignatureName: side === 'clinician' ? signatureName : nda.clinicianSignatureName,
          clinicianSignedAt: side === 'clinician' ? now : nda.clinicianSignedAt,
          companySigned,
          companySignatureName: side === 'company' ? signatureName : nda.companySignatureName,
          companySignedAt: side === 'company' ? now : nda.companySignedAt,
          status: nextStatus,
          completedAt: bothSigned ? now : nda.completedAt,
        };

        const logs = [...prev.activityLogs];
        const notifications = [...prev.notifications];

        if (bothSigned) {
          logs.unshift({
            id: `act-${Date.now()}`,
            timestamp: now,
            companyId: nda.companyId,
            companyName: comp?.name ?? 'Company',
            inventionId: nda.inventionId,
            inventionTitle: inv?.title ?? 'Invention',
            fileName: 'Invention-Specific NDA',
            activity: 'NDA completed',
            actorName: signatureName,
            actorRole: side,
            details: `Both parties completed simulated NDA signatures (${nda.documentVersion}). Clinician can now choose specific files to release to ${comp?.name}.`,
          });

          notifications.unshift({
            id: `not-${Date.now()}-c`,
            targetAccountId: 'clinician-morgan',
            title: 'NDA completed — ready for selective file release',
            message: `${comp?.name} & ${clin?.titlePrefix} completed the NDA for ${inv?.title}.`,
            createdAt: now,
            read: false,
            linkTo: '/clinician/vault',
            category: 'nda',
          });

          const targetCompAcc = accountForCompany(nda.companyId);
          if (targetCompAcc) {
            notifications.unshift({
              id: `not-${Date.now()}-co`,
              targetAccountId: targetCompAcc,
              title: 'NDA is fully completed',
              message: `Mutual NDA completed for ${inv?.title}. Released materials will appear in Authorized Files.`,
              createdAt: now,
              read: false,
              linkTo: '/company/files',
              category: 'nda',
            });
          }
        } else {
          if (side === 'clinician') {
            const targetCompAcc = accountForCompany(nda.companyId);
            if (targetCompAcc) {
              notifications.unshift({
                id: `not-${Date.now()}`,
                targetAccountId: targetCompAcc,
                title: 'The clinician signed the NDA',
                message: `Your signature is required to complete the NDA for ${inv?.title}.`,
                createdAt: now,
                read: false,
                linkTo: '/company/agreements',
                category: 'nda',
              });
            }
          } else {
            notifications.unshift({
              id: `not-${Date.now()}`,
              targetAccountId: 'clinician-morgan',
              title: 'NDA awaiting your signature',
              message: `${comp?.name} signed the NDA for ${inv?.title}.`,
              createdAt: now,
              read: false,
              linkTo: '/clinician/agreements',
              category: 'nda',
            });
          }
        }

        return {
          ...prev,
          ndas: prev.ndas.map((n) => (n.id === ndaId ? updatedNda : n)),
          activityLogs: logs,
          notifications,
        };
      });

      pushToast('Simulated signature recorded', 'Demo NDA workflow state updated across both accounts.', 'success');
    },
    [pushToast]
  );

  const releaseFilesToCompany = useCallback(
    (inventionId: string, companyId: string, fileIds: string[], stageNote: string) => {
      const intro = state.introRequests.find(
        (r) => r.inventionId === inventionId && r.companyId === companyId && r.status === 'Accepted'
      );
      const nda = state.ndas.find(
        (n) => n.inventionId === inventionId && n.companyId === companyId && n.status === 'Fully signed'
      );
      if (!intro) {
        return { ok: false, reason: 'An accepted introduction is required before releasing files.' };
      }
      if (!nda) {
        return { ok: false, reason: 'The invention-specific NDA must be fully signed by both parties first.' };
      }

      const now = new Date().toISOString();
      const comp = state.companies.find((c) => c.id === companyId);
      const inv = state.inventions.find((i) => i.id === inventionId);
      const clin = state.clinicians.find((c) => c.id === inv?.clinicianId);

      const existingForPair = state.fileReleases.filter(
        (r) => r.inventionId === inventionId && r.companyId === companyId
      );
      const nextStageNumber =
        existingForPair.reduce((max, r) => Math.max(max, r.stageNumber), 0) + 1;

      const newRecords: FileReleaseRecord[] = [];
      const newLogs: ActivityLogEntry[] = [];

      fileIds.forEach((fid, idx) => {
        const alreadyActive = existingForPair.some((r) => r.fileId === fid && r.active);
        if (alreadyActive) return;
        const fileObj = state.files.find((f) => f.id === fid);
        if (!fileObj) return;
        newRecords.push({
          id: `rel-${Date.now()}-${idx}`,
          inventionId,
          fileId: fid,
          companyId,
          clinicianId: inv?.clinicianId ?? 'clin-1',
          ndaId: nda.id,
          stageNumber: nextStageNumber,
          stageNote: stageNote.trim() || `Stage ${nextStageNumber} confidential release`,
          releasedAt: now,
          active: true,
        });
        newLogs.push({
          id: `act-${Date.now()}-${idx}`,
          timestamp: now,
          companyId,
          companyName: comp?.name ?? 'Company',
          inventionId,
          inventionTitle: inv?.title ?? 'Invention',
          fileId: fid,
          fileName: fileObj.name,
          activity: 'File access granted',
          actorName: clin?.fullName ?? 'Dr. Olivia Morgan',
          actorRole: 'clinician',
          details: `Stage ${nextStageNumber} release granted exclusively to ${comp?.name}. ${stageNote.trim() || ''}`.trim(),
          stageLabel: `Stage ${nextStageNumber}`,
        });
      });

      if (newRecords.length === 0) {
        return { ok: false, reason: 'Selected files are already released to this company.' };
      }

      setState((prev) => {
        const targetAcc = accountForCompany(companyId);
        const nextNotifs = [...prev.notifications];
        if (targetAcc) {
          nextNotifs.unshift({
            id: `not-${Date.now()}`,
            targetAccountId: targetAcc,
            title: 'New confidential files released to your company',
            message: `${newRecords.length} file${newRecords.length > 1 ? 's' : ''} released for ${inv?.title} (Stage ${nextStageNumber}).`,
            createdAt: now,
            read: false,
            linkTo: '/company/files',
            category: 'file',
          });
        }
        return {
          ...prev,
          fileReleases: [...newRecords, ...prev.fileReleases],
          activityLogs: [...newLogs, ...prev.activityLogs],
          notifications: nextNotifs,
        };
      });

      pushToast(
        `Released ${newRecords.length} file${newRecords.length > 1 ? 's' : ''} to ${comp?.name}`,
        'Permissions are isolated to this company and recorded in the access log.',
        'success'
      );
      return { ok: true };
    },
    [state, pushToast]
  );

  const revokeFileAccess = useCallback(
    (releaseId: string) => {
      const now = new Date().toISOString();
      setState((prev) => {
        const rec = prev.fileReleases.find((r) => r.id === releaseId);
        if (!rec || !rec.active) return prev;
        const comp = prev.companies.find((c) => c.id === rec.companyId);
        const inv = prev.inventions.find((i) => i.id === rec.inventionId);
        const fileObj = prev.files.find((f) => f.id === rec.fileId);
        const clin = prev.clinicians.find((c) => c.id === rec.clinicianId);

        const logEntry: ActivityLogEntry = {
          id: `act-${Date.now()}`,
          timestamp: now,
          companyId: rec.companyId,
          companyName: comp?.name ?? 'Company',
          inventionId: rec.inventionId,
          inventionTitle: inv?.title ?? 'Invention',
          fileId: rec.fileId,
          fileName: fileObj?.name ?? 'File',
          activity: 'Access revoked',
          actorName: clin?.fullName ?? 'Dr. Olivia Morgan',
          actorRole: 'clinician',
          details: `Revoked ${comp?.name}'s access to ${fileObj?.name}. File returns to locked state for this company.`,
        };

        return {
          ...prev,
          fileReleases: prev.fileReleases.map((r) =>
            r.id === releaseId ? { ...r, active: false, revokedAt: now } : r
          ),
          activityLogs: [logEntry, ...prev.activityLogs],
        };
      });

      pushToast('File access revoked', 'The selected company can no longer access this file.', 'warning');
    },
    [pushToast]
  );

  const toggleSaveInvention = useCallback(
    (companyId: string, inventionId: string) => {
      setState((prev) => ({
        ...prev,
        companies: prev.companies.map((c) => {
          if (c.id !== companyId) return c;
          const exists = c.savedInventionIds.includes(inventionId);
          return {
            ...c,
            savedInventionIds: exists
              ? c.savedInventionIds.filter((id) => id !== inventionId)
              : [inventionId, ...c.savedInventionIds],
          };
        }),
      }));
    },
    []
  );

  const requestIntroduction = useCallback(
    (inventionId: string, companyId: string, message: string) => {
      const now = new Date().toISOString();
      const inv = state.inventions.find((i) => i.id === inventionId);
      const comp = state.companies.find((c) => c.id === companyId);

      const newReq: IntroductionRequest = {
        id: `req-${Date.now()}`,
        inventionId,
        clinicianId: inv?.clinicianId ?? 'clin-1',
        companyId,
        message,
        status: 'Pending',
        createdAt: now,
      };

      setState((prev) => ({
        ...prev,
        introRequests: [newReq, ...prev.introRequests],
        activityLogs: [
          {
            id: `act-${Date.now()}`,
            timestamp: now,
            companyId,
            companyName: comp?.name ?? 'Company',
            inventionId,
            inventionTitle: inv?.title ?? 'Invention',
            fileName: 'Introduction Workflow',
            activity: 'Introduction requested',
            actorName: comp?.contactName ?? 'Company Representative',
            actorRole: 'company',
            details: `${comp?.name} submitted an introduction request. No charge occurs unless accepted.`,
          },
          ...prev.activityLogs,
        ],
        notifications: [
          {
            id: `not-${Date.now()}`,
            targetAccountId: 'clinician-morgan',
            title: `${comp?.name ?? 'A company'} requested an introduction`,
            message: `New request for ${inv?.title ?? 'your invention'}. Review and choose whether to accept.`,
            createdAt: now,
            read: false,
            linkTo: '/clinician/requests',
            category: 'introduction',
          },
          ...prev.notifications,
        ],
      }));

      pushToast(
        'Introduction request sent',
        'Switch to Dr. Olivia Morgan in the Demo Switcher to review and accept this request.',
        'success'
      );
      return newReq;
    },
    [state.inventions, state.companies, pushToast]
  );

  const activateSubscription = useCallback(
    (companyId: string, plan: SubscriptionPlan) => {
      const now = new Date();
      const renewal = new Date(now);
      if (plan === 'monthly') renewal.setMonth(renewal.getMonth() + 1);
      else renewal.setFullYear(renewal.getFullYear() + 1);
      const renewalStr = renewal.toISOString().slice(0, 10);

      setState((prev) => {
        const targetAcc = accountForCompany(companyId);
        const nextNotifs = [...prev.notifications];
        if (targetAcc) {
          nextNotifs.unshift({
            id: `not-${Date.now()}`,
            targetAccountId: targetAcc,
            title: 'Your subscription is active',
            message: `Founding ${plan === 'annual' ? 'Annual ($1,000/yr)' : 'Monthly ($100/mo)'} membership activated. You may now complete pending NDAs.`,
            createdAt: now.toISOString(),
            read: false,
            linkTo: '/company/agreements',
            category: 'subscription',
          });
        }

        const updatedNdas = prev.ndas.map((n) =>
          n.companyId === companyId && n.status === 'Not initiated'
            ? { ...n, status: 'Awaiting company signature' as const }
            : n
        );

        return {
          ...prev,
          companies: prev.companies.map((c) =>
            c.id === companyId
              ? {
                  ...c,
                  subscriptionStatus: 'active',
                  subscriptionPlan: plan,
                  nextRenewalDate: renewalStr,
                  paymentMethodLast4: '4242',
                }
              : c
          ),
          ndas: updatedNdas,
          notifications: nextNotifs,
        };
      });

      pushToast(
        'Demo subscription activated',
        'No real payment was processed. You can now proceed to the invention-specific NDA.',
        'success'
      );
    },
    [pushToast]
  );

  const changeSubscriptionPlan = useCallback(
    (companyId: string, plan: SubscriptionPlan) => {
      setState((prev) => ({
        ...prev,
        companies: prev.companies.map((c) =>
          c.id === companyId ? { ...c, subscriptionPlan: plan, subscriptionStatus: 'active' } : c
        ),
      }));
      pushToast(
        'Subscription plan updated',
        `Switched to Founding ${plan === 'annual' ? 'Annual ($1,000/year)' : 'Monthly ($100/month)'} (demo).`,
        'success'
      );
    },
    [pushToast]
  );

  const cancelSubscription = useCallback(
    (companyId: string) => {
      setState((prev) => ({
        ...prev,
        companies: prev.companies.map((c) =>
          c.id === companyId ? { ...c, subscriptionStatus: 'cancelled' } : c
        ),
      }));
      pushToast('Subscription cancelled (demo)', 'Auto-renewal has been disabled for this simulated account.', 'warning');
    },
    [pushToast]
  );

  const canCompanyAccessFile = useCallback(
    (companyId: string, fileId: string): boolean => {
      const fileObj = state.files.find((f) => f.id === fileId);
      if (!fileObj) return false;
      const introAccepted = state.introRequests.some(
        (r) =>
          r.inventionId === fileObj.inventionId &&
          r.companyId === companyId &&
          r.status === 'Accepted'
      );
      if (!introAccepted) return false;

      const ndaCompleted = state.ndas.some(
        (n) =>
          n.inventionId === fileObj.inventionId &&
          n.companyId === companyId &&
          n.status === 'Fully signed'
      );
      if (!ndaCompleted) return false;

      const activeRelease = state.fileReleases.some(
        (r) =>
          r.inventionId === fileObj.inventionId &&
          r.fileId === fileId &&
          r.companyId === companyId &&
          r.active
      );
      return activeRelease;
    },
    [state.files, state.introRequests, state.ndas, state.fileReleases]
  );

  const recordFileInteraction = useCallback(
    (companyId: string, fileId: string, action: 'File viewed' | 'File downloaded'): boolean => {
      if (!canCompanyAccessFile(companyId, fileId)) {
        return false;
      }
      const now = new Date().toISOString();
      const fileObj = state.files.find((f) => f.id === fileId);
      const inv = state.inventions.find((i) => i.id === fileObj?.inventionId);
      const comp = state.companies.find((c) => c.id === companyId);

      setState((prev) => ({
        ...prev,
        activityLogs: [
          {
            id: `act-${Date.now()}`,
            timestamp: now,
            companyId,
            companyName: comp?.name ?? 'Company',
            inventionId: fileObj?.inventionId ?? '',
            inventionTitle: inv?.title ?? 'Invention',
            fileId,
            fileName: fileObj?.name ?? 'File',
            activity: action,
            actorName: comp?.contactName ?? 'Company User',
            actorRole: 'company',
            details:
              action === 'File downloaded'
                ? `Simulated authorized download by ${comp?.name} (short-lived signed URL in production).`
                : `Opened authorized preview inside confidential viewer.`,
          },
          ...prev.activityLogs,
        ],
        notifications: [
          {
            id: `not-${Date.now()}`,
            targetAccountId: 'clinician-morgan',
            title:
              action === 'File downloaded'
                ? `${comp?.name} downloaded your file`
                : `${comp?.name} accessed your released file`,
            message: `${comp?.contactName} (${comp?.name}) ${
              action === 'File downloaded' ? 'downloaded' : 'viewed'
            } ${fileObj?.name}.`,
            createdAt: now,
            read: false,
            linkTo: '/clinician/activity',
            category: 'file',
          },
          ...prev.notifications,
        ],
      }));

      if (action === 'File downloaded') {
        pushToast(`Simulated download: ${fileObj?.name}`, 'Event logged in Clinician & Admin audit trails.', 'success');
      }
      return true;
    },
    [canCompanyAccessFile, state.files, state.inventions, state.companies, pushToast]
  );

  const updateClinicianVerification = useCallback(
    (clinicianId: string, status: VerificationStatus, reviewNotes: string) => {
      const now = new Date().toISOString();
      setState((prev) => {
        const clin = prev.clinicians.find((c) => c.id === clinicianId);
        return {
          ...prev,
          clinicians: prev.clinicians.map((c) =>
            c.id === clinicianId
              ? {
                  ...c,
                  verificationStatus: status,
                  reviewNotes,
                  verifiedAt: status === 'Verified' ? now : c.verifiedAt,
                }
              : c
          ),
          notifications: [
            {
              id: `not-${Date.now()}`,
              targetAccountId: 'clinician-morgan',
              title: `Verification status updated: ${status}`,
              message: `${clin?.fullName ?? 'Clinician account'} reviewed by Invendue operations.`,
              createdAt: now,
              read: false,
              linkTo: '/clinician/profile',
              category: 'verification',
            },
            ...prev.notifications,
          ],
        };
      });
      pushToast(`Clinician marked as ${status}`, 'Verification record updated.');
    },
    [pushToast]
  );

  const updateInventionStatus = useCallback(
    (inventionId: string, status: InventionStatus, adminReviewNotes: string) => {
      const now = new Date().toISOString();
      setState((prev) => {
        const inv = prev.inventions.find((i) => i.id === inventionId);
        return {
          ...prev,
          inventions: prev.inventions.map((i) =>
            i.id === inventionId
              ? {
                  ...i,
                  status,
                  adminReviewNotes,
                  publishedAt: status === 'Published' ? now.slice(0, 10) : i.publishedAt,
                }
              : i
          ),
          notifications: [
            {
              id: `not-${Date.now()}`,
              targetAccountId: 'clinician-morgan',
              title:
                status === 'Published'
                  ? 'Your invention has been approved'
                  : `Invention status updated to ${status}`,
              message: `${inv?.title ?? 'Invention'} is now ${status.toLowerCase()}.`,
              createdAt: now,
              read: false,
              linkTo: `/clinician/inventions/${inventionId}`,
              category: 'admin',
            },
            ...prev.notifications,
          ],
        };
      });
      pushToast(`Invention status set to ${status}`, status === 'Published' ? 'Listing is now discoverable in the company marketplace.' : undefined, 'success');
    },
    [pushToast]
  );

  const getCompanyReleasedFiles = useCallback(
    (companyId: string, inventionId: string) =>
      state.fileReleases.filter(
        (r) => r.companyId === companyId && r.inventionId === inventionId && r.active
      ),
    [state.fileReleases]
  );

  const getNdaForPair = useCallback(
    (inventionId: string, companyId: string) =>
      state.ndas.find((n) => n.inventionId === inventionId && n.companyId === companyId),
    [state.ndas]
  );

  const getIntroForPair = useCallback(
    (inventionId: string, companyId: string) =>
      state.introRequests.find((r) => r.inventionId === inventionId && r.companyId === companyId),
    [state.introRequests]
  );

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback((accountId: AccountId) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.targetAccountId === accountId ? { ...n, read: true } : n
      ),
    }));
  }, []);

  const activeAccount = useMemo(
    () => DEMO_ACCOUNTS.find((a) => a.id === state.activeAccountId) ?? DEMO_ACCOUNTS[0],
    [state.activeAccountId]
  );

  const currentClinician = useMemo(
    () => state.clinicians.find((c) => c.id === 'clin-1') ?? state.clinicians[0],
    [state.clinicians]
  );

  const currentCompany = useMemo(() => {
    if (activeAccount.role === 'company') {
      return state.companies.find((c) => c.id === activeAccount.entityId) ?? state.companies[0];
    }
    return state.companies[0];
  }, [activeAccount, state.companies]);

  const value: MarketplaceContextValue = {
    ...state,
    demoAccounts: DEMO_ACCOUNTS,
    activeAccount,
    currentClinician,
    currentCompany,
    toasts,
    dismissToast,
    pushToast,
    switchAccount,
    resetDemoData,
    registerClinician,
    registerCompany,
    createInvention,
    updateInvention,
    uploadConfidentialFile,
    respondToIntroRequest,
    releaseFilesToCompany,
    revokeFileAccess,
    signNda,
    toggleSaveInvention,
    requestIntroduction,
    activateSubscription,
    changeSubscriptionPlan,
    cancelSubscription,
    recordFileInteraction,
    updateClinicianVerification,
    updateInventionStatus,
    canCompanyAccessFile,
    getCompanyReleasedFiles,
    getNdaForPair,
    getIntroForPair,
    markNotificationRead,
    markAllNotificationsRead,
  };

  return <MarketplaceContext.Provider value={value}>{children}</MarketplaceContext.Provider>;
};

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) throw new Error('useMarketplace must be used inside MarketplaceProvider');
  return ctx;
}
