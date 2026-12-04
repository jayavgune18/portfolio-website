# Jay Avgune — Portfolio

The source for Jay Avgune's portfolio website, built with React and Vite.

<p align="center">
  <img src="./front-end/public/personal.png" alt="Jay Avgune" width="120" />
</p>

**Live site:** [jayavgune.vercel.app](https://jayavgune.vercel.app/)

## Features

- Responsive portfolio sections for introduction, about, skills, projects, experience, certifications, GitHub activity, and contact.
- Motion effects and custom UI components.
- Contact form powered by EmailJS.
- Resume and certificate downloads from the site's public assets.
- Search and social-sharing metadata.

## Tech stack

- React 18 and Vite 5
- Tailwind CSS 4
- Framer Motion
- React Icons
- EmailJS Browser SDK

## Run locally

Requirements: Node.js 18 or newer and npm.

```bash
git clone https://github.com/jayavgune18/portfolio-website.git
cd portfolio-website/front-end
npm ci
npm run dev
```

Vite prints the local development URL after the server starts.

## Build

Run these commands from `front-end/`:

```bash
npm run build
npm run preview
```

The production build is written to `front-end/dist/`.

## EmailJS configuration

The contact form configuration is in [`Contact.jsx`](./front-end/src/components/Contact.jsx). Configure it with the EmailJS service ID, template ID, and public key for your account. EmailJS public keys are intended for browser use; **never put a private key, password, or other secret in client-side code or commit it to Git**. Restrict the EmailJS service to the domains where the site is hosted.

## Deployment

- **Vercel:** Set the project root to `front-end`, use `npm run build` as the build command, and `dist` as the output directory.
- **Netlify:** The repository's [`netlify.toml`](./netlify.toml) configures the `front-end/` base, build command, publish directory, and SPA fallback.

## Repository layout

```text
front-end/
├── public/          # Publicly served images, resume, and certificates
├── src/
│   ├── components/  # Page sections and reusable UI
│   ├── hooks/       # Reusable React hooks
│   ├── lib/         # Shared utilities
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── vite.config.js
netlify.toml         # Netlify build and redirect configuration
```

Files in `front-end/public/` are included in the deployed site and are publicly accessible. Do not place confidential documents or credentials there.
