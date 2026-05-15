# DGNL Master - AI Agent Instructions

## Project Overview

DGNL Master is a Vietnamese entrance exam preparation SaaS platform built with React 19, TypeScript, Firebase (Auth + Firestore), and Google Gemini AI. It features tiered monetization (FREE/BASIC_VIP/PRACTICE_VIP/ADVANCED_VIP), real-time user tracking, and AI-powered tutoring.

See [README.md](README.md) for detailed setup and features.

## Build & Run Commands

- `npm run dev`: Start development server (Vite + Express SSR on port 3000)
- `npm run build`: Bundle frontend and Node.js backend
- `npm run start`: Run production server
- `npm run lint`: TypeScript type checking
- `npm run clean`: Remove dist/ directory

## Key Conventions

- **Authentication**: Use `useAuth()` from AuthContext for user state and profile
- **Feature Gating**: Wrap premium features with `<FeatureGate requiredPackage="BASIC_VIP" fallback="lock">`
- **Firestore**: Use real-time listeners (onSnapshot) for live updates; handle errors with context
- **Routing**: Protected routes require authentication and/or entrance test completion
- **Monetization**: Package hierarchy: FREE < BASIC_VIP < PRACTICE_VIP < ADVANCED_VIP; check `packageStatus === 'ACTIVE'`
- **Email**: Use Nodemailer for notifications; falls back to console if not configured

## Architecture Notes

- **State Management**: AuthContext provides user/profile with optimistic updates to prevent stale snapshot reverts
- **Data Model**: User docs in Firestore with immutable fields (isAdmin, createdAt); transactions auto-created on upgrade
- **Security**: Firestore rules enforce ownership and admin checks; validate against [security_spec.md](security_spec.md)
- **Backend**: Express server handles email notifications; dev mode uses Vite middleware
- **AI Integration**: Gemini API for chat tutoring; requires GEMINI_API_KEY

## Common Pitfalls

- Avoid self-promotion to admin: Firestore rules prevent setting isAdmin
- Handle stale snapshots: Use 10-second ignore window after upgrades
- Email silently fails: Check MAIL_USER/MAIL_PASS env vars
- Port conflicts: Change hardcoded port 3000 in server.ts if needed
- Firestore costs: onSnapshot listeners scale with users

## Key Files

- [src/contexts/AuthContext.tsx](src/contexts/AuthContext.tsx): Auth and profile management
- [src/App.tsx](src/App.tsx): Routing and protected routes
- [src/components/FeatureGate.tsx](src/components/FeatureGate.tsx): Premium feature access control
- [firestore.rules](firestore.rules): Database security rules
- [server.ts](server.ts): Backend API and email handling
- [src/constants.ts](src/constants.ts): Entrance test questions and answers</content>
  <parameter name="filePath">c:\Users\ADMIN\Downloads\dgnl-master\AGENTS.md
