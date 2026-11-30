# Boyu Yang — Academic Homepage

A lightweight, minimalist academic website built with plain HTML, CSS and JavaScript. It needs no build step, framework, backend or database, and it deploys directly to GitHub Pages.

## Folder layout

```
index.html              Main single-page site
project.html            Project detail page template (project.html?id=<project-id>)
css/style.css           All styles (design tokens at the top)
js/content.js           ← ALL editable content lives here
js/common.js            Shared rendering helpers
js/main.js              Renders index.html
js/project.js           Renders project.html
assets/images/          Profile photo, favicon, social preview image
assets/projects/        Project and publication thumbnails / GIFs
assets/docs/            CV PDF
.nojekyll               Tells GitHub Pages to serve files as-is
```

## Updating content

Edit **`js/content.js`** only. You don't need to touch the HTML.

| What | Where in `content.js` |
|---|---|
| Bio, title, photo | `profile` |
| Email / GitHub / LinkedIn / Scholar / CV | `links`: leave `""` to hide a link |
| News | `news`: add `{ date: "2027-01", text: "..." }`. Entries are sorted automatically |
| Research interests | `researchInterests` |
| Publications | `publications`: when the list is empty, the section and its nav link are hidden |
| Projects | `projects`: set `type` to `research`, `reproduction`, `course`, `thesis` or `project` |
| Education / experience | `education`, `experience`: incomplete entries are hidden |
| Footer date | `lastUpdated` |

The site follows these rules automatically:
- An empty link (`""`) is never displayed, so the page never shows a broken link.
- Any entry with `show: false` is hidden.
- A project gets a **Details** page only when it has a `detail` object. Empty detail fields (`setup`, `results`, `contributions`, `media`) are hidden.

### Replace the profile photo
1. Save a square photo (about 400×400 px, under 150 KB) as `assets/images/profile.jpg`.
2. In `content.js`, set `profile.photo: "assets/images/profile.jpg"`.

### Add a project thumbnail or demo GIF
Put the file in `assets/projects/` and set `thumbnail: "assets/projects/your-file.gif"`. Thumbnails display at an 8:5 ratio (for example 480×300). Images load lazily, but keep GIFs under about 2 MB.

### Update the CV
Replace `assets/docs/Boyu_Yang_CV.pdf` with a new file of the same name.

## Run locally

Opening `index.html` directly works. To match GitHub Pages exactly, run a local server:

```bash
cd path/to/this/folder
python -m http.server 8000
# then open http://localhost:8000
```

## Deploy to GitHub Pages

**Option A — personal site at `https://<username>.github.io/`** (recommended)
1. On GitHub, create a public repository named exactly `<username>.github.io`.
2. Upload the *contents* of this folder (so `index.html` is at the repository root), either by dragging the files into GitHub's web uploader or with:
   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<username>/<username>.github.io.git
   git push -u origin main
   ```
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, then set the branch to `main` and the folder to `/ (root)`. Save.
4. After about a minute, the site is live at `https://<username>.github.io/`.

**Option B — project site:** use any repository name. The site will be at `https://<username>.github.io/<repo>/`. All paths are relative, so it works without changes.

### After deploying
- In `index.html`, set `og:url` to your real URL. Change `og:image` to an absolute URL (for example `https://<username>.github.io/assets/images/og-image.png`) so link previews work on LinkedIn and Slack.
- Add your GitHub profile URL to `links.github` in `content.js`.

## Placeholders still to fill in
- `links.github`: empty, so it is hidden
- `links.googleScholar`: empty, so it is hidden
- Profile photo: placeholder image
- Project `type` for the SPICE, GPT-SoVITS and SAM2 projects: currently the neutral "Project"
- Project links (GitHub, report, demo): all empty, so they are hidden
- News item for starting the M.S.: hidden until the month is confirmed
- Project thumbnails: simple illustrative SVGs, not real results. Replace them with your own figures.
