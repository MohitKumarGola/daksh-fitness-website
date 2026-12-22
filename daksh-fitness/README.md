# DAKSH FITNESS & NUTRITION – Website (React + Vite + Tailwind)

## 0. What is in this project
`src/components/` = gym website sections, `src/components/store/` = Supplement Store, `src/data/supplements.js` = product list,
`src/config.js` = phone, address, WhatsApp, Instagram, `src/assets/` = logo and photos, `netlify.toml` = Netlify settings.

## 1. Replace photos and logo (already included)
Copy files into `src/assets/` (see `src/assets/README.txt`):
- `logo.png` – navbar/footer logo (also replace `public/favicon.svg` or add a `favicon.png`)
- `hero.jpg` – hero background
- `about.jpg` – About section
- `gallery/` – gallery photos (`01.jpg`, `02.jpg`, ...). Use clean photos only, no phone/Google screenshots.
Edit phone, address, Instagram in `src/config.js` (paste your real Instagram link in `instagram`).

## 2. Run locally in VS Code
1. Install Node.js (LTS) from https://nodejs.org
2. Open the project folder in VS Code (File > Open Folder).
3. Open the terminal: Terminal > New Terminal.
4. `npm install`
5. `npm run dev` then open the http://localhost:5173 link.
6. Production build: `npm run build` (creates the `dist` folder). Test it with `npm run preview`.

## 3. Upload to GitHub
1. Create an account at https://github.com and click New repository (name: `daksh-fitness`, leave empty).
2. In the VS Code terminal:
```
git init
git add .
git commit -m "Daksh Fitness website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/daksh-fitness.git
git push -u origin main
```
(`node_modules` and `dist` are ignored automatically.)

## 4. Deploy free on Netlify
1. Sign up at https://netlify.com with GitHub.
2. Add new site > Import an existing project > GitHub > choose `daksh-fitness`.
3. Build command: `npm run build`   Publish directory: `dist`   -> Deploy.
4. Every `git push` updates the live site automatically.

## 5. Custom domain (later)
Buy a domain (e.g. dakshfitness.in). In Netlify: Site configuration > Domain management > Add a domain, then follow the DNS steps shown (point your registrar's nameservers to Netlify, or add the records it lists). Free HTTPS is enabled automatically.

## 6. Supplement Store
- Opens at `/supplement-store` (link in the navbar). Netlify is already set up for this via `netlify.toml` and `public/_redirects`.
- Products live in `src/data/supplements.js`. Add a product by copying one `P(...)` line. No prices anywhere – by design.
- **Product photos:** save a clean pack photo as `src/assets/products/<product-id>.jpg` (e.g. `nuke-pre-workout.jpg`). Until then a "Product image coming soon" placeholder shows. Use photos you have the right to use (your own, or supplied by the brand/distributor).
- Instagram link is set in `src/config.js`.
