# Invendue — Interactive Medical Innovation Marketplace Demo

An interactive, frontend-only sales demonstration of **Invendue**, a two-sided medical invention marketplace connecting verified independent clinician inventors with medical device manufacturers, distributors, and R&D organizations.

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Demo Architecture

- **Framework:** React 18, TypeScript, Vite, Tailwind CSS v4, React Router v6
- **Motion & 3D:** Framer Motion, Three.js with React Three Fiber (`@react-three/fiber` & `@react-three/drei`)
- **Shared State:** Local browser state (`MarketplaceContext` persisted in `localStorage`) so actions in one perspective immediately appear across Clinician, Company, and Admin views.
- **Local Media:** Real local MP4 video footage (`public/media/hero-medical-lab.mp4` and `public/media/prototype-assembly.mp4`) and bespoke editorial photography (`public/images/*.jpg`).

## Demo Accounts (Bottom-Left Demo Mode Switcher)

1. **Dr. Olivia Morgan** — Clinician Inventor (Anesthesiology) · `/clinician/dashboard`
2. **MedAxis Technologies** — Active Founding Member · `/company/dashboard`
3. **NovaMed Devices** — Second Company (Unsubscribed / Isolated Permissions) · `/company/dashboard`
4. **Invendue Admin** — Platform Verification & Oversight · `/admin/dashboard`

Use **Reset** in the Demo Mode switcher at any time to restore the initial dataset.

## Key Routes

- Public site: `/`, `/how-it-works`, `/pricing`, `/faq`, `/glossary`, `/privacy`, `/terms`, `/login`
- Registration: `/register/clinician`, `/register/company`
- Clinician: `/clinician/dashboard`, `/clinician/inventions`, `/clinician/inventions/new`, `/clinician/inventions/:id`, `/clinician/requests`, `/clinician/vault`, `/clinician/agreements`, `/clinician/activity`, `/clinician/profile`, `/clinician/settings`
- Company: `/company/dashboard`, `/company/marketplace`, `/company/marketplace/:id`, `/company/saved`, `/company/requests`, `/company/connections`, `/company/agreements`, `/company/files`, `/company/subscription`, `/company/profile`
- Admin: `/admin/dashboard`, `/admin/clinicians`, `/admin/verification`, `/admin/companies`, `/admin/inventions`, `/admin/requests`, `/admin/agreements`, `/admin/subscriptions`, `/admin/activity`, `/admin/legal`, `/admin/settings`

## Prototype Honesty & Production Security Note

All authentication, credential verification, Stripe checkout/portal actions, NDA signatures, and confidential file releases are simulated locally in the browser for demonstration purposes. The production architecture requires server-side authentication, role-based authorization, invention-specific NDA enforcement, private object storage (e.g. Amazon S3) with multipart uploads and short-lived signed download URLs, and server-side audit logging.
