# Setica Web (`https://setica.in`)

Official web platform for **Setica** — spanning custom AI silicon & GPU superclusters, frontier foundation models, developer APIs, enterprise SaaS software, and consumer AI applications.

## Customizing Product & Model Names

All flagship placeholder names (models, chips/GPUs, SaaS apps, consumer apps, and site metadata) live in one file:

- `src/data/catalog.ts`

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm start
```

## Deploying to Vercel & Linking `https://setica.in`

1. Push this folder to your new GitHub repository:
   ```bash
   git add .
   git commit -m "Initial Setica web platform"
   git branch -M main
   git remote add origin <YOUR_NEW_GITHUB_REPO_URL>
   git push -u origin main
   ```
2. In **Vercel**, import the new GitHub repository (framework preset: **Next.js**).
3. Verify the preview deployment (`*.vercel.app`).
4. In your old Vercel project settings (**Domains**), remove `setica.in` (and `www.setica.in` if configured), then immediately add `setica.in` to this new Vercel project's **Domains** tab.
   - Alternative: in your existing Vercel project's **Settings -> Git**, disconnect the old repository and connect this new repository instead so `setica.in` stays attached automatically.
