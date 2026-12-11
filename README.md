# GenZ College of Engineering — Portfolio Website

A static college portfolio website for **GenZ College of Engineering, Malasiya** —
5,000 students, 300 staff, 10 departments, and a college-owned bus service.
Built with plain HTML, CSS, and JavaScript. No backend, no build step.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home — hero, college facts, featured departments, bus service |
| `about.html` | About — college story, fact table, all 10 departments (filterable), bus service |
| `contact.html` | Contact — office details and a validated enquiry form |
| `style.css` | All styles; design tokens are CSS variables in `:root` |
| `script.js` | Mobile nav, active page, stat counters, department filter, form validation |

## Run locally

Open `index.html` in a browser, or serve the folder:

```powershell
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploy on GitHub Pages

1. Push these files to a GitHub repository.
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch.**
3. Select your branch and `/ (root)`, then save.
4. Your site is live at `https://<user>.github.io/<repo>/`.

## Replace before publishing

Email and phone below were supplied by the college and are already on the site.
The remaining items are placeholders, chosen so the site could be built before
the real details were supplied (see the grill-me decisions in `Agents.md`):

- [x] **Email** — `example123@gmail.com` in `contact.html` and the
      `CONTACT_EMAIL` constant at the top of `script.js`.
- [x] **Phone** — `1234567894` in `contact.html`.
- [ ] **Street address** — only the place ("Malasiya") is shown in
      `contact.html`; add the street address when available.
- [ ] **Office hours** in `contact.html`, if they differ.
- [ ] **Department names** — the standard 10 names in `about.html`
      (and the matching `<option>` list in `contact.html`). Edit both places.
- [ ] **Admissions specifics** — eligibility, dates, documents, and fees in the
      admissions section of `about.html` (`#admissions`) are generic steps;
      replace with the college's real process if it differs.
- [ ] **Bus routes and timetable** — Routes A/B/C in `about.html` use generic
      campus stops; add the real towns, pickup points, and timings when known.
- [ ] **Logo / photos** — optional; the site currently uses an inline SVG
      drawing and a text monogram, so nothing external needs hosting.

## Design notes

- Blueprint/drawing-office theme: deep blueprint navy (`--ink`), cool paper
  (`--paper`), machine teal (`--teal`), and safety amber (`--amber`) used in
  a single place. Type: Archivo (display), Public Sans (body), IBM Plex Mono
  only inside the hero drawing's title block.
- The contact form cannot post to a server (static site, no API keys), so
  `script.js` validates it in the browser and opens the visitor's mail app
  with the message pre-addressed.
- Rules from `Agents.md`: semantic HTML, CSS variables in `style.css`, no new
  packages without asking, short functions with comments only on tricky parts.
