# Publishing this site on GitHub Pages

## Verification: Is it possible?

**Yes.** This repo is suitable for GitHub Pages.

- **What this site is**: A React (Vite) single-page app. The landing page uses only static data from `client/src/lib/data.ts` and one image from `attached_assets`. No server or API calls are used for the main content.
- **What GitHub Pages needs**: Static files only (HTML, JS, CSS, images). No Node server, no database.
- **Conclusion**: You can build the client to static files and serve them from GitHub Pages. The existing server, Drizzle, and backend are not required for the public landing page.

---

## Two ways to host on GitHub Pages

| Type | Repo name | Site URL | Base path |
|------|-----------|----------|-----------|
| **User/org site** | `username.github.io` | `https://username.github.io/` | `/` (default) |
| **Project site** | Any other name (e.g. `githubpersonal`) | `https://username.github.io/githubpersonal/` | `/githubpersonal/` |

You only need to set the base path when using a **project site**.

---

## Step 1: Build the static site

### Option A – User/org site (repo name is `username.github.io`)

```bash
npm run build:client
```

Output will be in **`dist/public`**. Use that folder as the root of what you deploy.

### Option B – Project site (repo has another name, e.g. `githubpersonal`)

Set the base path to match your repo name (with leading and trailing slash), then build:

**Windows (PowerShell):**
```powershell
$env:GITHUB_PAGES_BASE = "/githubpersonal/"
npm run build:client
```

**Windows (CMD):**
```cmd
set GITHUB_PAGES_BASE=/githubpersonal/
npm run build:client
```

**Linux / macOS:**
```bash
GITHUB_PAGES_BASE=/githubpersonal/ npm run build:client
```

Replace `githubpersonal` with your actual repo name. Output is again in **`dist/public`**.

---

## Step 2: Deploy to GitHub Pages

### Method 1: Deploy from the `gh-pages` branch (recommended)

1. **Create and push a branch that contains only the built files:**

   From the repo root, after building (Step 1):

   ```bash
   cd dist/public
   git init
   git checkout -b gh-pages
   git add -A
   git commit -m "Deploy to GitHub Pages"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin gh-pages --force
   ```

   Or, from the repo root, using a separate deploy folder (avoids leaving `dist` in history):

   ```bash
   npm run build:client
   # If project site, set GITHUB_PAGES_BASE first (see Option B above)
   npx rimraf deploy && mkdir deploy && cp -r dist/public/* deploy && cd deploy
   git init && git checkout -b gh-pages
   git add -A && git commit -m "Deploy to GitHub Pages"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin gh-pages --force
   ```

   On Windows you can copy with `xcopy dist\public deploy\ /E /I` instead of `cp -r`.

2. **Turn on GitHub Pages:**
   - Repo → **Settings** → **Pages**
   - **Source**: Deploy from a branch
   - **Branch**: `gh-pages` (or the branch you used)
   - **Folder**: `/ (root)`
   - Save. The site will be at `https://YOUR_USERNAME.github.io/YOUR_REPO/` (project) or `https://YOUR_USERNAME.github.io/` (user site).

### Method 2: GitHub Actions (build and deploy on every push)

A workflow is included at **`.github/workflows/deploy-pages.yml`**. It:

- Runs on every push to `main` (and can be triggered manually from the Actions tab).
- Sets the base path automatically: `/` for a user/org site repo (`*.github.io`), `/{repo-name}/` for a project site.
- Builds the client and deploys `dist/public` to GitHub Pages.

**To use it:**

1. Push the repo (including the `.github/workflows/deploy-pages.yml` file) to GitHub.
2. In the repo go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push to `main` (or run the workflow manually). The first run may need **Settings → Pages** to be set to GitHub Actions if it isn’t already.

No need to run `build:client` locally for deployment when using this workflow.

---

## Summary

| Step | Action |
|------|--------|
| 1 | Choose user site (`username.github.io`) or project site (other repo name). |
| 2 | For **project site**, set `GITHUB_PAGES_BASE=/your-repo-name/` when building. |
| 3 | Run `npm run build:client`. Use the contents of **`dist/public`** as the site root. |
| 4 | Either push `dist/public` to a `gh-pages` branch and set Pages to that branch, or use a GitHub Actions workflow to build and deploy on push. |

After the first deploy, the site may take a couple of minutes to appear. If you use a project site, open `https://YOUR_USERNAME.github.io/YOUR_REPO/` (with the trailing slash and correct repo name).
