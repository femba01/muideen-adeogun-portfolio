# Muideen Adeogun - Frontend Engineer Portfolio

A responsive engineering portfolio built with Next.js, TypeScript, and Tailwind CSS.

## Features

- Real project screenshots and case-study summaries
- Downloadable resume
- Responsive desktop, tablet, and mobile layouts
- Accessible navigation and keyboard focus states
- Reduced-motion support
- SEO and Open Graph metadata

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Push to GitHub

Create an empty GitHub repository, then run:

```bash
git init
git add .
git commit -m "Build new portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

## Deploy to the existing Vercel project

In Vercel, open the project currently serving `muideen-portfolio.vercel.app`.

1. Open **Settings -> Git**.
2. Connect the new GitHub repository or change the connected repository.
3. Keep the framework preset as **Next.js**.
4. Leave the root directory as `./`.
5. Deploy the `main` branch.

No environment variables are required.
