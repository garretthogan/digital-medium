# Deploying to GitHub Pages

1. **Enable GitHub Pages** (when you’re ready):
   - Repo → **Settings** → **Pages**
   - Under **Build and deployment**, set **Source** to **GitHub Actions**

2. **Deploy**:
   - Pushing to `main` runs the workflow and deploys the built site.
   - To run manually: **Actions** → **Deploy to GitHub Pages** → **Run workflow**

3. **URL**: `https://<your-username>.github.io/<repo-name>/`

The app is built with `BASE_PATH=/<repo-name>/` so it works correctly on that subpath.
