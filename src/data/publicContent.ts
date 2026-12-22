export interface FaqItem {
  question: string;
  answer: string;
}

export interface GlossaryTerm {
  term: string;
  category: string;
  definition: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Who can submit an invention?',
    answer:
      'Independent practicing or formerly practicing clinicians — including physicians, nurses, physician assistants, nurse practitioners, CRNAs, paramedics, and EMTs — can apply to list medical inventions. Every clinician account goes through credential verification before listings are published.',
  },
  {
    question: 'Do companies see clinician identities?',
    answer:
      'No. Public and marketplace invention listings are strictly anonymous. Companies see the clinical problem, non-confidential description, specialty, and development stage, along with a "Verified clinician inventor" designation. Identifying details are never shown during browsing.',
  },
  {
    question: 'Is browsing free for companies?',
    answer:
      'Yes. Verified medical device manufacturers, distributors, and R&D organizations can register, browse anonymous invention listings, save opportunities, and submit introduction requests without an upfront subscription charge.',
  },
  {
    question: 'When does a company pay?',
    answer:
      'Companies are charged only after a clinician accepts their introduction request, according to the applicable founding subscription arrangement ($100/month or $1,000/year). Browsing and submitting requests do not trigger billing.',
  },
  {
    question: 'What happens when a clinician declines?',
    answer:
      'If a clinician declines an introduction request, the company is notified respectfully, no subscription charge is triggered for that declined request, no NDA is initiated, and the clinician remains anonymous.',
  },
  {
    question: 'When are confidential files released?',
    answer:
      'Accepting an introduction never automatically exposes confidential files. Materials become eligible for release only after the introduction is accepted, the applicable subscription is active, the invention-specific NDA is signed by both parties, and the clinician explicitly selects which files to release to that specific company.',
  },
  {
    question: 'Does every invention have its own NDA?',
    answer:
      'Yes. Each NDA is tied to one specific invention and one specific company. Signing an NDA for one invention does not grant confidentiality coverage or access to any other invention in a clinician’s portfolio.',
  },
  {
    question: 'Can clinicians release files in stages?',
    answer:
      'Yes. Staged disclosure is built into the confidential vault. A clinician might release a non-CAD overview PDF first, follow with a prototype demonstration video after an initial call, and share STEP or DWG engineering files only when deeper technical diligence begins.',
  },
  {
    question: 'Can clinicians control access for multiple companies?',
    answer:
      'Yes. Every company maintains an independent permission record. Releasing a file to Company A never grants Company B access to that file — even if both companies have signed NDAs for the same invention. Access can also be revoked at any time.',
  },
  {
    question: 'What happens after a subscription is cancelled?',
    answer:
      'When a company cancels its founding subscription, renewal stops at the end of the current billing period. Existing NDA confidentiality obligations continue according to the terms of those agreements, while new introduction workflows require an active membership.',
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Clinician inventor',
    category: 'Participants',
    definition:
      'A verified healthcare professional — such as a physician, nurse, CRNA, PA, NP, paramedic, or EMT — who identifies an unmet clinical need in practice and develops an invention concept, drawing, or prototype.',
  },
  {
    term: 'Medical device company',
    category: 'Participants',
    definition:
      'A registered manufacturer, distributor, medtech company, healthcare product firm, or R&D organization seeking clinical inventions to evaluate, co-develop, license, or commercialize.',
  },
  {
    term: 'Intellectual property',
    category: 'Protection',
    definition:
      'Creations of clinical and engineering insight — including technical designs, CAD models, prototypes, drawings, and patentable mechanisms — whose ownership and confidentiality remain with the inventor unless separately licensed or assigned.',
  },
  {
    term: 'Anonymous listing',
    category: 'Discovery',
    definition:
      'A curated public invention dossier visible to registered companies that communicates the clinical problem, category, and development stage without revealing the inventor’s name, employer, or contact information.',
  },
  {
    term: 'Introduction request',
    category: 'Workflow',
    definition:
      'A formal message sent by a medical device company expressing interest in a specific anonymous invention. The clinician reviews the company’s profile and message before choosing whether to accept or decline.',
  },
  {
    term: 'Non-disclosure agreement',
    category: 'Protection',
    definition:
      'An invention-specific and company-specific confidentiality agreement completed by both parties after an accepted introduction and before any confidential technical materials are released.',
  },
  {
    term: 'Confidential materials',
    category: 'Vault',
    definition:
      'Private technical files stored in the clinician’s invention vault — such as overview PDFs, prototype videos, engineering drawings (DWG), and 3D CAD models (STEP, STL, SLDPRT) — never exposed on public listings.',
  },
  {
    term: 'Staged disclosure',
    category: 'Vault',
    definition:
      'The practice of sharing confidential invention materials incrementally — for example, releasing an overview document first, prototype footage second, and CAD models third — as trust and diligence deepen.',
  },
  {
    term: 'Access log',
    category: 'Audit',
    definition:
      'A chronological audit record capturing every file upload, permission grant, view, download, access revocation, and NDA completion for a given invention and company.',
  },
  {
    term: 'Medical device commercialization',
    category: 'Industry',
    definition:
      'The multi-stage path of turning a clinical invention into a regulated, manufacturable product ready for hospital and patient use — encompassing engineering refinement, regulatory clearance, quality systems, and distribution.',
  },
];
