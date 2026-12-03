# Ascent Studio — Website

A five-page, responsive website for a professional multi-industry creative design studio. Built with plain HTML, CSS and JavaScript — no framework, no build step, no paid service. It works when you open `index.html` locally and on GitHub Pages.

Tagline: **Crafting Growth. Elevating Brands.**

## Files

```
index.html          Home
about.html          About the studio
services.html       Services
work.html           Our Work (concept layouts)
contact.html        Contact + enquiry form
assets/
  css/style.css     All styling. Colours are at the top (:root)
  js/script.js      Menu, scroll animations, form
  img/logo.png      YOUR LOGO (add this file — see below)
  favicon.svg       Browser tab icon
.nojekyll           Optional GitHub Pages helper
```

## Add your logo

Save your logo as `logo.png` inside `assets/img/`. The site shows it automatically in the header and footer of all five pages. Until the file is there, the text mark "A+S ASCENT STUDIO" is shown instead. Tips: a transparent PNG about 400–600 px wide and under 200 KB works best. The footer places the logo on a small white badge so it stays readable on deep teal.

## Easy edits

| I want to… | Edit… |
|---|---|
| Change colours | `:root { ... }` at the top of `assets/css/style.css` |
| Change the email address | Search `ascentstudio14@gmail.com` in all pages and `assets/js/script.js` |
| Change the Instagram link | Search `ascentstudio_14` in all five HTML files |
| Edit the menu or footer | `<header>` and `<footer>` are repeated in each HTML file — change all five |
| Edit the industries list | The `<ul class="segments">` on `index.html` and `about.html`, and the "Your industry" list in `contact.html` |
| Edit service details | `services.html` (one `<article class="service-detail">` per service) |
| Turn off a scroll animation | Remove its selector from `revealSelectors` in `assets/js/script.js` |

## Our Work page

The tiles on the home and work pages are **concept layouts**, clearly labelled "Concept". They are not client projects. When you have approved projects, put images in `assets/img/` and use the commented template inside `work.html`. Only publish client work you have permission to show. Do not add testimonials, client names, awards or statistics you cannot prove.

## Contact form

The form checks the fields, then opens the visitor's email app with the enquiry filled in. Nothing is stored on a server. If the email app does not open, the page offers a "copy the enquiry" button.

## Publish on GitHub Pages (free)

1. Sign in at github.com and click **New repository**. Name it, for example, `ascent-studio-website`. Choose **Public**, then **Create repository**.
2. Unzip the download into a new folder. You should see `index.html` directly inside it, next to the `assets` folder.
3. In your new repository click **Add file → Upload files**. Open the unzipped folder, select everything inside it (`index.html`, the other four pages and the `assets` folder), and drag it into GitHub. Do not upload the ZIP itself.
4. Click **Commit changes**. Check that `index.html` is listed at the top level of the repository, not inside another folder.
5. Open **Settings → Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
6. Choose branch **main** and folder **/ (root)**, then click **Save**.
7. Wait 1–3 minutes and refresh the Pages screen. Your address appears at the top:
   `https://YOUR-USERNAME.github.io/ascent-studio-website/`
8. Open it and click through all five pages.

To update later, upload changed files with the same names and folders and commit. The site refreshes automatically.

Tips
- File names are case-sensitive on GitHub. Keep them lowercase, and name the logo exactly `logo.png`.
- `.nojekyll` is optional here. Hidden files may not appear in your file window; the site works without it.
- A custom domain is optional and can be added later in **Settings → Pages → Custom domain**.

## Prompt for future edits

"Please edit this existing Ascent Studio static website without changing its five-page structure, light white / deep-teal / orange visual identity, responsive layout, relative links or GitHub Pages compatibility. Keep it plain HTML, CSS and JavaScript with no paid services or build tools. Do not invent client names, testimonials, awards, statistics or contact details. Ask before changing brand facts. Return complete updated files and explain exactly where each file belongs."

## Adding your own work (v3)

Put images in these folders. Use the exact names listed in each folder's `README.txt`. Size about 1200 x 900 px, `.jpg`, under 300 KB. Any image that is missing is skipped automatically, so you can add them a few at a time.

| Folder | Where it appears |
|---|---|
| `assets/img/hero/` | Home page top (hero-1, hero-2, hero-3). Replaces the sample card |
| `assets/img/services/` | Services page, 3 images under each service |
| `assets/img/portfolio/` | Our Work page, up to 4 per category. Concept tiles hide automatically |
| `assets/img/about/` | About page photo (studio.jpg) |
| `assets/img/logo.png` | Logo (header and footer) |

## Portfolio page

`portfolio.html` shows your portfolio PDF page by page (images in `assets/img/portfolio-pdf/`) and offers `assets/Ascent-Studio-Portfolio.pdf` for download. To update it, send the new PDF and the page images are regenerated.
