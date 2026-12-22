export type UserRole = 'clinician' | 'company' | 'admin';

export type AccountId =
  | 'clinician-morgan'
  | 'company-medaxis'
  | 'company-novamed'
  | 'admin-invendue';

export type ClinicianRoleType =
  | 'Physician'
  | 'Nurse'
  | 'Physician Assistant'
  | 'Nurse Practitioner'
  | 'CRNA'
  | 'Paramedic'
  | 'EMT';

export type VerificationStatus =
  | 'Pending verification'
  | 'Verified'
  | 'Rejected'
  | 'Additional info requested';

export type InventionStatus =
  | 'Draft'
  | 'Pending review'
  | 'Approved'
  | 'Published'
  | 'Paused'
  | 'Rejected';

export type DevelopmentStage =
  | 'Concept & Clinical Need'
  | 'CAD & Engineering Drawings'
  | 'Early Bench Prototype'
  | 'Working prototype'
  | 'Pre-clinical Evaluation';

export type IntroRequestStatus =
  | 'Pending'
  | 'Accepted'
  | 'Declined';

export type NdaStatus =
  | 'Not initiated'
  | 'Awaiting clinician signature'
  | 'Awaiting company signature'
  | 'Fully signed'
  | 'Expired';

export type SubscriptionPlan = 'monthly' | 'annual';
export type SubscriptionStatus = 'inactive' | 'active' | 'cancelled';

export type FileFormat =
  | 'PDF'
  | 'DOCX'
  | 'JPG'
  | 'PNG'
  | 'MP4'
  | 'STEP'
  | 'STL'
  | 'SLDPRT'
  | 'DWG';

export type FileCategory =
  | 'Technical Document'
  | 'Prototype Video'
  | 'Engineering Drawing'
  | 'CAD Model'
  | 'Clinical Photo';

export interface ClinicianProfile {
  id: string;
  fullName: string;
  titlePrefix: string;
  email: string;
  phone: string;
  role: ClinicianRoleType;
  specialty: string;
  licenseNumber: string;
  licensingState: string;
  yearsExperience: number;
  employer: string;
  verificationStatus: VerificationStatus;
  submittedAt: string;
  verifiedAt?: string;
  reviewNotes?: string;
  documents: {
    name: string;
    type: string;
    size: string;
    uploadedAt: string;
  }[];
  initials: string;
}

export interface CompanyProfile {
  id: string;
  name: string;
  email: string;
  website: string;
  country: string;
  companyType:
    | 'Medical device manufacturer'
    | 'Distributor'
    | 'Medical technology company'
    | 'Healthcare product company'
    | 'Research and development organization';
  categories: string[];
  contactName: string;
  contactRole: string;
  description: string;
  registeredAt: string;
  subscriptionStatus: SubscriptionStatus;
  subscriptionPlan?: SubscriptionPlan;
  nextRenewalDate?: string;
  paymentMethodLast4?: string;
  savedInventionIds: string[];
  initials: string;
}

export interface ConfidentialFile {
  id: string;
  inventionId: string;
  name: string;
  format: FileFormat;
  category: FileCategory;
  sizeLabel: string;
  sizeBytes: number;
  uploadedAt: string;
  stageLabel?: string;
  description: string;
  previewType: 'pdf' | 'video' | 'cad' | 'image' | 'drawing';
  previewAsset?: string;
}

export interface FileReleaseRecord {
  id: string;
  inventionId: string;
  fileId: string;
  companyId: string;
  clinicianId: string;
  ndaId: string;
  stageNumber: number;
  stageNote: string;
  releasedAt: string;
  revokedAt?: string;
  active: boolean;
}

export interface Invention {
  id: string;
  clinicianId: string;
  title: string;
  category: string;
  specialty: string;
  shortDescription: string;
  publicDescription: string;
  clinicalProblem: string;
  howItWorks: string;
  intendedUse: string;
  potentialBenefits: string[];
  industryRelevance: string;
  developmentStage: DevelopmentStage;
  existingPrototypes: string;
  keywords: string[];
  coverImage?: string;
  status: InventionStatus;
  submittedAt: string;
  publishedAt?: string;
  adminReviewNotes?: string;
}

export interface IntroductionRequest {
  id: string;
  inventionId: string;
  clinicianId: string;
  companyId: string;
  message: string;
  status: IntroRequestStatus;
  createdAt: string;
  respondedAt?: string;
  declineReason?: string;
}

export interface NdaAgreement {
  id: string;
  inventionId: string;
  clinicianId: string;
  companyId: string;
  introRequestId: string;
  status: NdaStatus;
  initiatedAt: string;
  clinicianSigned: boolean;
  clinicianSignatureName?: string;
  clinicianSignedAt?: string;
  companySigned: boolean;
  companySignatureName?: string;
  companySignedAt?: string;
  completedAt?: string;
  documentVersion: string;
}

export type ActivityType =
  | 'File uploaded'
  | 'File access granted'
  | 'File viewed'
  | 'File downloaded'
  | 'Access updated'
  | 'Access revoked'
  | 'NDA completed'
  | 'Introduction requested'
  | 'Introduction accepted'
  | 'Introduction declined';

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  companyId?: string;
  companyName: string;
  inventionId: string;
  inventionTitle: string;
  fileId?: string;
  fileName: string;
  activity: ActivityType;
  actorName: string;
  actorRole: UserRole;
  details: string;
  stageLabel?: string;
}

export interface LegalAcceptanceRecord {
  id: string;
  userId: string;
  userName: string;
  userRole: 'clinician' | 'company';
  documentName: string;
  version: string;
  acceptedAt: string;
  status: 'Accepted';
}

export interface AppNotification {
  id: string;
  targetAccountId: AccountId;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  linkTo: string;
  category: 'introduction' | 'nda' | 'file' | 'subscription' | 'admin' | 'verification';
}

export interface DemoAccount {
  id: AccountId;
  role: UserRole;
  label: string;
  sublabel: string;
  entityId: string;
  defaultRoute: string;
  initials: string;
}
