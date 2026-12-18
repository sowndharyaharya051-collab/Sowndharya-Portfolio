# Sowndharya E — Personal Portfolio Website

A modern, responsive, recruiter-friendly personal portfolio built with semantic HTML5, modular CSS3, and vanilla JavaScript using strictly verified resume details and sanitized public credentials.

**Headline:** Aspiring AI Engineer | Software Developer | AI & DS Undergraduate

## Project Structure

```text
d:\protfolio sownd\
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── profile.jpg
│   │   └── favicon.svg
│   ├── certificates/
│   │   ├── nptel-genai-cv.jpeg          # Sanitized public copy (ID/QR redacted)
│   │   ├── codealpha-internship.jpeg    # Sanitized public copy (ID/QR redacted)
│   │   ├── quantexa-hackathon.jpeg
│   │   ├── technomind-karpagam.jpeg
│   │   ├── electera-cit.jpeg
│   │   ├── symposium-sasurie.jpeg
│   │   └── workshop-svhec.jpeg
│   └── resume/                          # Place sanitized 4-project PDF here when ready
├── .gitignore
└── README.md
```

## Key Features

- **Responsive Navigation & Theme Toggle**: Sticky header with active section tracking, mobile/compact hamburger menu (`<=1120px`), light/dark mode persisted in `localStorage`, and accessible `:focus-visible` outlines.
- **Verified Resume Content**: Hero, About Me, Undergraduate Education (CGPA `8.63/10`, Third Year, Expected `2028`), categorized Technical Skills (no fake percentages), and Internship Experience timeline.
- **Strictly 4 Core Projects**:
  1. *StudentBot – AI-Powered Student Management System*
  2. *AI Resume Skill Gap Analyzer*
  3. *Business Data Analytics Dashboard*
  4. *FinGuard AI – Digital Payment Safety Assistant* (clearly marked as Hackathon Concept / Prototype)
- **Accessible Modals**: Project Details modal and Certificate Lightbox viewer with `Tab`/`Shift+Tab` focus trapping, background `inert` state, `Esc` closing, and focus restoration.
- **Direct Contact**: Privacy-first contact section with a direct **Send Email** (`mailto:`) button, LinkedIn, and GitHub links (no third-party form service or visitor data collection).

## Local Execution

Run a local static server from `d:\protfolio sownd`:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deployment Instructions (Wait for Privacy Approval Before Publishing)

### Option A: GitHub Pages
1. Initialize Git and push to a GitHub repository:
   ```powershell
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/sowndharyaharya051-collab/<repo-name>.git
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages → Source**, select `Deploy from a branch`, choose `main` and `/ (root)`, and save.

### Option B: Netlify
1. Log in to [Netlify](https://www.netlify.com) and click **Add new site → Import an existing project** (or drag-and-drop `d:\protfolio sownd`).
2. Leave the build command empty and set publish directory to `.` (root).

## Updating Content in the Future

- **Resume**: Add your sanitized 4-project PDF as `assets/resume/Sowndharya_E_Resume.pdf` (without private phone numbers) and uncomment the Download Resume CTA blocks in `index.html`.
- **Certificates**: Always redact private roll numbers/student IDs/QR codes before adding public certificate images to `assets/certificates/`.
- **Projects**: Update the `PROJECTS` object in `js/script.js` and add verified GitHub/Live Demo links inside `.project-actions` in `index.html` once public.
