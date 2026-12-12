# Form & Field

A responsive sample portfolio for an independent architecture studio, built with React and Vite. Studio details and project descriptions are fictional; photography is loaded from Unsplash.

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local URL in the terminal. To create a production build, run `npm run build`.

## Publish to GitHub Pages

Create an empty GitHub repository, then connect this project and push the `main` branch:

```bash
git init
git add .
git commit -m "Create Form & Field architecture portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

The workflow in `.github/workflows/pages.yml` builds and deploys the site on each push. In the repository's **Settings > Pages**, set the build and deployment source to **GitHub Actions**. The first deployment runs after the workflow is pushed.

Replace the sample studio details, email address, and image selections before using the site for a real practice.