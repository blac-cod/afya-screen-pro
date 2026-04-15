# Afya-Screen Pro

A minimal Vite + React app for patient registration and vitals risk assessment.

## Local development

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite (usually `http://127.0.0.1:5173`).

## Build

```bash
npm run build
```

## GitHub Pages deployment

1. Create a GitHub repository and push this project to it.
2. Replace the `homepage` field in `package.json` with your repository URL:
   - `https://<your-github-username>.github.io/<repo-name>/`
3. Run:
   ```bash
   npm run deploy
   ```
4. In GitHub repo settings, verify Pages source is set to the `gh-pages` branch.
5. The site will be available at the URL from the `homepage` field.

## Optional automatic deploy via GitHub Actions

This repo includes a workflow that can run on push to `main`.
If you prefer manual deploy, you can ignore the workflow.
