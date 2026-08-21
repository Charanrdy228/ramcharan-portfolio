# Ramcharan Reddy Eluri — Portfolio

Modern portfolio built with React 19 + TanStack Start + Vite 7 + Tailwind CSS v4.

## Run locally

```bash
npm install      # or: bun install
npm run dev      # http://localhost:8080
npm run build    # production build
```

Node 20+ recommended.

## Environment

`.env` is included. It only holds public keys (Lovable Cloud URL + publishable key).
EmailJS credentials for the contact form live in `src/components/Portfolio.tsx`.

## File structure

```
ramcharan-portfolio/
├── package.json            # dependencies & scripts
├── vite.config.ts          # Vite config (port 8080, .docx assets)
├── tsconfig.json
├── components.json         # shadcn/ui config
├── .env                    # public env vars
├── README.md
└── src/
    ├── routes/
    │   ├── __root.tsx      # HTML shell, Toaster, global head
    │   └── index.tsx       # home page -> renders <Portfolio />
    ├── components/
    │   ├── Portfolio.tsx   # entire portfolio UI (all sections)
    │   └── ui/             # shadcn primitives (button, dialog, ...)
    ├── hooks/              # useTheme, useTyping, use-mobile
    ├── assets/
    │   ├── hero-3d.jpg
    │   ├── Ramcharan_Reddy_Resume.docx
    │   └── mern-internship-certificate.jpeg
    ├── lib/                # utils
    ├── integrations/       # backend client
    ├── styles.css          # Tailwind v4 theme tokens
    ├── router.tsx / start.ts / server.ts
    └── routeTree.gen.ts    # generated route tree (do not edit)
```

## Sections
Hero, About, Skills, Projects (with detail modals + DOI link), Experience
(internship certificate modal), Certifications, Contact (EmailJS), Footer.
