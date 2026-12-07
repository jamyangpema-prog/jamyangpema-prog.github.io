# Jamyang Pema · Civil Engineering Portfolio

A fast, static portfolio website built with plain HTML5, CSS3 and vanilla JavaScript.
No frameworks, no build step, no paid services. It runs on GitHub Pages or Netlify for free.

---

## What's in the folder

```
portfolio/
├── index.html                 The whole site (Home, About, Experience, Projects, Education, Skills, Contact)
├── 404.html                   Custom "page not found" page (GitHub Pages and Netlify use it automatically)
├── css/
│   ├── style.css              Colours, fonts, components and section styles
│   └── responsive.css         Tablet and phone layouts
├── js/
│   ├── projects.js            The 7 project case studies (edit text and add photos here)
│   └── main.js                Menu, timeline tabs, project gallery, case-study pop-up, contact form
├── assets/
│   ├── documents/
│   │   ├── Jamyang-Pema-Resume.pdf   PUBLIC resume (see "Your resume" below)
│   │   └── certificates/             Optional certificate scans
│   ├── images/
│   │   ├── drawings/          Illustrative technical schematics used until you add photos
│   │   ├── projects/<id>/     Put your own project photos here
│   │   ├── portrait-placeholder.svg
│   │   └── og-image.png       Preview image shown when the link is shared on LinkedIn
│   └── icons/                 JP favicon in SVG and PNG sizes
├── site.webmanifest, robots.txt, sitemap.xml
└── .nojekyll                  Tells GitHub Pages to serve files exactly as they are
```

---

## Publish on GitHub Pages (recommended, free, HTTPS)

Your web address will be **https://jamyangpema-prog.github.io/**

The site's SEO tags, LinkedIn preview and sitemap already point at that address. If you choose a
different repository name or a custom domain, see "If your address is different" below.

### Option A: in the browser (no software needed)

1. Sign in at **github.com** as `jamyangpema-prog`.
2. Click **+** (top right) → **New repository**.
3. Repository name: **`jamyangpema-prog.github.io`** (exactly this, all lower case).
   Set it to **Public**. Leave "Add a README" unticked. Click **Create repository**.
4. On the new empty repository page, click **uploading an existing file**.
5. Unzip `jp-portfolio.zip` on your computer. Open the `portfolio` folder, select **everything
   inside it** (not the folder itself), and drag it into the browser window.
   Make sure `index.html` is at the top level, not inside a sub-folder.
   *Tip:* the `.nojekyll` file is hidden on Mac/Windows. The site works without it, so don't worry if it doesn't upload.
6. Scroll down and click **Commit changes**.
7. Go to **Settings → Pages**. Under "Build and deployment", set **Source: Deploy from a branch**,
   **Branch: main**, folder **/ (root)**, and click **Save**.
8. Wait 1–2 minutes and refresh. The page shows **"Your site is live at https://jamyangpema-prog.github.io/"**.
9. Under **Settings → Pages**, tick **Enforce HTTPS** if it isn't ticked already.

### Option B: with Git on the command line

```bash
cd portfolio
git init
git add .
git commit -m "Publish portfolio"
git branch -M main
git remote add origin https://github.com/jamyangpema-prog/jamyangpema-prog.github.io.git
git push -u origin main
```
Then do steps 7–9 above.

### Updating the site later

Edit the files on GitHub (click a file → pencil icon → **Commit changes**) or upload replacements.
The live site updates within a minute or two.

---

## Alternative: Netlify (also free)

1. Go to **app.netlify.com/drop** and sign up or log in (free plan).
2. Drag the unzipped `portfolio` folder onto the page.
3. Netlify gives you an address like `https://random-name.netlify.app`. Under
   **Site configuration → Change site name** you can make it e.g. `jamyang-pema.netlify.app`.
4. Update the addresses in the files (next section) to your Netlify address and drag the folder in again.

---

## If your address is different

Search the project for `https://jamyangpema-prog.github.io/` and replace it with your real address in:

- `index.html` (canonical link, Open Graph and Twitter tags, structured data)
- `robots.txt` and `sitemap.xml`

The LinkedIn preview image must be a full `https://` address, so this step matters for link previews.

If you publish to a **project** repository (e.g. `github.com/jamyangpema-prog/portfolio`) instead of
`jamyangpema-prog.github.io`, the site lives at `…github.io/portfolio/` and the links in `404.html`
that start with `/` need the `/portfolio/` prefix. Using the `jamyangpema-prog.github.io` repository name avoids this.

---

## Check the LinkedIn preview

After publishing, paste your address into **linkedin.com/post-inspector** to see the preview card
and refresh LinkedIn's cached copy.

---

## Personalise it

### Your portrait
1. Save a professional head-and-shoulders photo as `assets/images/portrait.jpg`
   (portrait shape, about 960 × 1200 px, under 300 KB).
2. In `index.html`, find `portrait-placeholder.svg` and change it to `portrait.jpg`.
   Change the `alt` text to `Jamyang Pema`.

### Project photos, CAD renders and drawings
1. Put the images in `assets/images/projects/<project-id>/` (folders already exist).
   Resize to about 1600 px wide and save as JPG (under 400 KB each) so the site stays fast.
2. In `js/projects.js`, find the project and fill in its `photos` list, and optionally `cover`:
   ```js
   cover: "assets/images/projects/jsw-law/zone-b-frame.jpg",
   photos: [
     { src: "assets/images/projects/jsw-law/zone-b-frame.jpg", caption: "Zone B RCC frame" },
     { src: "assets/images/projects/jsw-law/facade.jpg", caption: "Rabsey timber facade installation" }
   ],
   ```
3. Once all your photos are in, open `js/main.js` and set `SHOW_PLACEHOLDER_HINTS = false`.

Only use photos you took or have permission to use, and check that employers and clients
are comfortable with project photos being published.

### Text
All project text is in `js/projects.js`. Everything else is in `index.html`.

---

## Your resume

`assets/documents/Jamyang-Pema-Resume.pdf` is a **public version** of your resume made for the website.
Compared with your full resume it:

- shows **"Perth, Western Australia"** instead of your street address,
- **removes your mobile number** (recruiters can email you; add it back if you want it public),
- replaces all referee names, phone numbers and emails with **"Professional references are available on request."**

The text was removed from the PDF, not just covered up. When you update your resume, export a
new public copy the same way and replace this file, keeping the same file name.

---

## Contact form

The form opens the visitor's own email app with the message filled in, addressed to
jamyang.pema@gmail.com. It does not store or send anything itself, so there is no backend to run.

If you would rather receive messages without the visitor's email app, you can use
**Formspree** (free tier): create a form at formspree.io, then in `index.html` change
`<form class="contact-form" id="contact-form" novalidate …>` to include
`action="https://formspree.io/f/YOUR_ID" method="POST"`, and in `js/main.js` delete the
`/* ---------- Contact form ---------- */` block.

---

## Features

Sticky navigation · mobile menu · smooth scrolling · interactive project gallery with filters ·
expandable case studies with shareable links (e.g. `/#project-jsw-law`) · interactive experience
timeline · career timeline · CBR data visualisation · subtle scroll animations (turned off for
visitors who prefer reduced motion) · resume download · copy-email button · back-to-top ·
JP favicon · SEO and structured data · LinkedIn/Open Graph preview · custom 404 page ·
keyboard and screen-reader friendly.

Tested in Chromium at desktop (1440 px), tablet (820 px) and phone (iPhone 13) sizes with no
console errors, no broken links and no sideways scrolling.

---

## Content notes

- Every fact comes from your resume. Nothing has been added.
- The project images are **illustrative schematics** drawn for this site and are labelled as such.
  They are not your project drawings or photographs. Replace them with your own material when you can.
- The double-brick shed case study states that the drawings are a draft for structural engineer review,
  not an approved or certified design.
- Skills are grouped by where you used them (professional roles, study/design projects, developing/familiar)
  instead of percentage bars.
