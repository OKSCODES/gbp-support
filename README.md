# GBP Support Frontend

A React + Tailwind CSS frontend prototype for a Google Business Profile support website.

## What is included

- Public website landing page
- Separate Client Portal UI
- Separate Admin Portal UI
- Case intake form UI
- Admin case queue UI
- Review, Suspension/Disabled, and Ownership service sections
- Tailwind CSS v4 through Vite plugin
- Firebase dependencies installed but not connected yet

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Firebase later

The UI is currently frontend-only. Later you can connect:

- Firebase Authentication for client/admin login
- Firestore for cases
- Firebase Storage for screenshots/documents
- Firebase Hosting for deployment

Suggested collections later:

- users
- cases
- caseMessages
- caseFiles
- adminNotes
- services
