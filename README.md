# CampusConnect

A modern, responsive college event discovery and registration platform built to centralize campus workshops, hackathons, cultural nights, and sports tournaments in one unified hub.

## Overview

College students frequently miss campus opportunities because event announcements are scattered across WhatsApp groups, physical posters, and disparate forms. **CampusConnect** solves this by providing a single, fast, mobile-friendly platform where students can browse curated events, filter by interest, inspect full event details, save favorites, and complete instant registration.

## Features

- **Hero & Featured Spotlight**: Clean introduction with live platform statistics (upcoming events, tracks, and total registrations) alongside a *Happening Soon* interactive spotlight and Featured Events showcase.
- **Curated Event Listings (8 Events)**: Covers **Workshops**, **Technical**, **Cultural**, and **Sports** with dates, times, venues, organizers, descriptions, and live seat/capacity progress bars.
- **Instant Search & Category Filters**: Real-time search by event name with quick clear action, category filter pills (`All`, `Workshops`, `Technical`, `Cultural`, `Sports`), `Saved` filter, and a friendly empty-state reset.
- **Accessible Event Details Modal**: Full event overview, highlights, eligibility/prerequisites, live capacity indicator, favorite toggle, and a one-click **Register for This Event** flow that pre-selects the event in the registration form.
- **Registration Form & Confirmation Pass**: Validates Full Name, College Email, and Selected Event with inline feedback, displays a confirmation card with a generated Pass ID (`CC-2027-XXXX`), updates live registration counts, and lists registered passes in `localStorage`.
- **Dark / Light Mode & Responsive Design**: Persisted theme toggle (`localStorage`) and responsive layouts tested across desktop, tablet, and mobile viewports.

## Tech Stack

- **HTML5**: Semantic structure, ARIA attributes, accessible modal dialog, and form validation.
- **CSS3**: Custom properties for light/dark theming, CSS Grid & Flexbox layouts, smooth transitions, and responsive media queries.
- **Vanilla JavaScript (ES6+)**: Modular event rendering, state management, `localStorage` persistence, and zero external build dependencies.

## Project Structure

```text
.
├── index.html      # Main HTML layout, hero, event sections, registration form, and modal
├── styles.css      # Design tokens, light/dark themes, responsive grids, and animations
├── events.js       # Curated dataset of 8 college events across 4 categories
├── app.js          # Search, filtering, favorites, modal, validation, and registration logic
├── vercel.json     # Vercel static hosting configuration (clean URLs)
├── .gitignore      # Standard ignores for OS, IDE, env, logs, and Vercel artifacts
└── README.md       # Project documentation
```

## Running Locally

Because CampusConnect is a zero-build static web application, you can run it with any static file server:

- **VS Code Live Server**: Right-click `index.html` and select **Open with Live Server**.
- **Node.js**:
  ```bash
  npx serve .
  ```
- **Python**:
  ```bash
  python -m http.server 8080
  ```

Then open `http://localhost:8080` (or the port printed by your server) in your browser.

## Deployment

### Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the **Framework Preset** as `Other` (no build command or custom output directory required) and click **Deploy**.

### Deploy to GitHub Pages

1. Push this repository to GitHub.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save.
