# Dr. Prachi Pragya — Orthodontist Website

A complete, production-ready, single-page website for **Dr. Prachi Pragya (BDS, MDS – Orthodontics)** at **Ramkrishna Memorial Medical And Dental Center, Kankarbagh, Patna, Bihar**.

It is a pure static website — **no backend, no database, no paid services** — and is designed to be hosted **free on GitHub Pages**.

---

## 1. What this project is

A premium, mobile-first website for the clinic with:

- Hero section with doctor introduction, experience highlights, **Book an Appointment (WhatsApp)** and **Call Now** buttons
- About the Doctor (education, experience, registration)
- Treatments & services (easy to edit in one file)
- Why Choose Us
- Clinic photo gallery with lightbox
- Patient feedback section (shows a neutral invitation until real feedback is added — no fake reviews)
- Contact & location section (Call / WhatsApp / Google Maps buttons)
- Footer with clinic details
- Sticky **Call / WhatsApp** bar at the bottom on mobile phones
- SEO metadata and structured data (verified information only)

## 2. Technologies used

| Technology    | Purpose                                  |
| ------------- | ---------------------------------------- |
| React 18      | User interface                           |
| Vite 5        | Build tool and dev server                |
| Modern CSS    | Styling (single `index.css`, no framework) |
| Lucide React  | Icons                                    |
| GitHub Actions| Automatic deployment to GitHub Pages     |

## 3. How to install Node.js

Node.js is only needed to **run and build** the website — not to view the deployed site.

1. Go to <https://nodejs.org>
2. Download the **LTS** version (18.x or higher) and run the installer.
3. Verify it worked — open a terminal (Command Prompt / PowerShell / Terminal) and run:

   ```bash
   node -v
   npm -v
   ```

   Both should print a version number.

## 4. How to download / clone the project

**Option A — clone with Git** (Git must be installed: <https://git-scm.com>):

```bash
git clone https://github.com/USERNAME/REPOSITORY-NAME.git
cd REPOSITORY-NAME
```

**Option B — download as ZIP:**

1. On the GitHub repository page, click the green **Code** button → **Download ZIP**.
2. Extract the ZIP and open the folder in a terminal.

## 5. How to run the website locally

Inside the project folder, run:

```bash
npm install
```

(This downloads the required libraries once — it needs internet and takes a minute or two.)

Then start the local preview:

```bash
npm run dev
```

Open the address shown in the terminal (usually <http://localhost:5173>) in your browser. Edit files and the page updates automatically. Press `Ctrl + C` to stop.

To test the final built version exactly as it will appear online:

```bash
npm run build
npm run preview
```

## 6. How to edit doctor and clinic details

**All content lives in one file: `src/config/clinic.js`.** Open it and edit the values between quotes. No other code changes are needed.

| What you want to change            | Where in `src/config/clinic.js` |
| ---------------------------------- | ------------------------------- |
| Doctor name / qualifications       | `doctor` section                |
| Experience years                   | `doctor.experienceOverall`, `doctor.experienceSpecialist` |
| Education entries                  | `doctor.education` list         |
| Registration details               | `doctor.registration`           |
| Clinic name / address / timings    | `clinic` section                |
| Phone number (display & dialler)   | `contact.phoneDisplay`, `contact.phoneTel` |
| WhatsApp number / message          | `contact.whatsappNumber`, `contact.whatsappMessage` |
| Google Maps link                   | `contact.googleMapsUrl`         |
| Image paths                        | `images` section                |
| Treatments list                    | `treatments` list               |
| Why-choose-us points               | `whyChooseUs` list              |
| Patient testimonials               | `testimonials` list             |
| Social media links                 | `social` section                |

> **Phone number format:** `phoneTel` and `whatsappNumber` must **not** contain spaces or `+` for WhatsApp (`918789893504`); `phoneTel` keeps the `+` (`+918789893504`).

## 7. How to replace doctor and clinic photographs

1. Open the `public/images/` folder (it contains a README listing the exact file names).
2. Save the real photos with these **exact names** — no code change required:

   | File name                 | Used for                          |
   | ------------------------- | --------------------------------- |
   | `doctor-prachi.jpg`       | Hero photo + gallery              |
   | `doctor-prachi-about.jpg` | "Meet Your Orthodontist" section  |
   | `clinic-exterior.jpg`     | Gallery — clinic exterior         |
   | `clinic-reception.jpg`    | Gallery — reception area          |
   | `treatment-room.jpg`      | Gallery — treatment room          |
   | `clinic-additional.jpg`   | Gallery — additional photo        |

3. Compress photos first (e.g. at <https://squoosh.app>) and keep each under ~300 KB.

Until a photo is added, the website shows a **neat designed placeholder** — never a broken image icon. To use `.png`/`.webp` files instead, change the extension in `src/config/clinic.js`.

## 8. How to add the Google Maps link

1. Open Google Maps, find the clinic, click **Share → Copy link**.
2. Open `src/config/clinic.js` and paste it:

   ```js
   googleMapsUrl: 'https://maps.app.goo.gl/xxxxxxxx',
   ```

While `googleMapsUrl` is empty, the "View on Google Maps" button stays **hidden** — the site never links to a wrong location.

## 9. How to update treatments

Edit the `treatments` list in `src/config/clinic.js`. Each item has an `icon` key (`consultation`, `metal`, `ceramic`, `alignment`, `malocclusion`, `retainers`), a `title` and a `description`. Add or remove items freely.

> **Important:** the current treatment list is a *suggested* set of orthodontic services. **Confirm actual availability with the clinic before publishing.** Descriptions are intentionally generic — avoid adding claims about equipment, technologies or results that have not been verified.

## 10. How to configure the GitHub repository

1. Create a free account at <https://github.com> if you don't have one.
2. Click **+** (top right) → **New repository**.
3. Name it (e.g. `prachi-pragya-website`), keep it **Public** (GitHub Pages on free accounts requires public repositories), and click **Create repository**.
4. In your project folder terminal, run:

   ```bash
   git init
   git add .
   git commit -m "Initial website"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPOSITORY-NAME.git
   git push -u origin main
   ```

## 11. How to enable GitHub Pages

1. On your repository page on GitHub, go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. That's all — do **not** choose "Deploy from a branch".

## 12. How to deploy using GitHub Actions

Deployment is **automatic**: the workflow at `.github/workflows/deploy.yml` builds the site and publishes it whenever code is pushed to the `main` branch.

- Push a change → GitHub runs the workflow (check the **Actions** tab for progress; first run takes ~1–2 minutes).
- You can also trigger it manually: **Actions** tab → **Deploy to GitHub Pages** → **Run workflow**.

The project already uses a relative base path (`base: './'` in `vite.config.js`), so it works for **any repository name** with no configuration changes.

**Using the root URL instead:** if you create a repository named exactly `USERNAME.github.io`, the site is published at `https://USERNAME.github.io/` (the root). Because of the relative base path, **no changes are needed** — the same workflow works unchanged.

## 13. How to access the published website

After the workflow finishes (green tick in the **Actions** tab):

- Project repository: `https://USERNAME.github.io/REPOSITORY-NAME/`
- `USERNAME.github.io` repository: `https://USERNAME.github.io/`

You can find the exact link in **Settings → Pages**, or in the workflow run summary.

## 14. How to make future changes and publish updates

1. Edit the files (usually only `src/config/clinic.js` and `public/images/`).
2. Check locally: `npm run dev`.
3. Commit and push:

   ```bash
   git add .
   git commit -m "Update clinic details"
   git push
   ```

4. The site redeploys automatically in a minute or two.

---

## Additional notes

- **Adding testimonials:** in `src/config/clinic.js`, add real feedback *with the patient's consent* to the `testimonials` list, e.g. `{ name: 'R. Kumar', text: '...' }`. While the list is empty, the website shows a neutral "share your feedback" invitation — **never fake reviews or ratings**.
- **Social links:** paste URLs into the `social` section; the icons appear in the footer automatically.
- **Social sharing image:** after adding `doctor-prachi.jpg` and deploying, open `index.html` and change the `og:image` meta tag to the full absolute URL (e.g. `https://USERNAME.github.io/REPOSITORY-NAME/images/doctor-prachi.jpg`) so it works on WhatsApp/Facebook link previews.
- **Hosting cost:** GitHub Pages hosting is **free**, subject to GitHub's applicable usage limits and terms of service (<https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages>).
- **Testing on mobile:** in the local preview, open the site on your phone (same Wi-Fi) or use your browser's developer tools device mode to check small screens.

## Project structure

```
├── .github/workflows/deploy.yml   ← GitHub Pages deployment workflow
├── public/
│   ├── favicon.svg                ← Tooth logo icon
│   └── images/                    ← Put all real photos here
├── src/
│   ├── components/                ← One file per page section
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Treatments.jsx
│   │   ├── WhyChooseUs.jsx
│   │   ├── Gallery.jsx            ← Includes the photo lightbox
│   │   ├── Testimonials.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── SmartImage.jsx         ← Graceful missing-photo placeholders
│   │   └── Logo.jsx
│   ├── config/clinic.js           ← ★ EDIT THIS FILE for all content
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                  ← All styling
├── index.html                     ← SEO meta tags & structured data
├── package.json
└── vite.config.js
```
