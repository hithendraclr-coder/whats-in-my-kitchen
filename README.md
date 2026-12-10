# Pantry — What's in My Kitchen? Recipe Finder

A responsive, beginner-friendly recipe finder website. Select ingredients you already have and discover recipes ranked by ingredient matches.

## Features
- Ingredient picker with live search and multi-select
- Recipe matching based on selected ingredients
- Cooking-time filter (15 / 30 minutes / any time)
- Recipe detail modal with ingredients and step-by-step instructions
- Save and remove favorite recipes using browser `localStorage`
- Dark mode / light mode toggle with saved theme preference
- Realistic ingredient thumbnail photos stored locally in `assets/`
- “Surprise me” button to open a random matching recipe
- Responsive layout for mobile, tablet and desktop
- Recipe-card photography loaded from Unsplash (internet connection required); ingredient thumbnails are included locally

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser.

No build tools, npm install, API keys, or backend are required.

## Publish on GitHub Pages
1. Create a new **public** GitHub repository.
2. Upload `index.html`, `styles.css`, `app.js`, `README.md`, and the `assets/` folder (keep the same folder structure).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select **main** and **/(root)**, then click **Save**.
6. Wait for GitHub Pages to publish the site. Your URL will look like `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Notes
- Favorites are saved on the same browser/device where they were added.
- Recipe photos and Google Fonts are external resources; the site itself works without them, but images/fonts need internet access.
