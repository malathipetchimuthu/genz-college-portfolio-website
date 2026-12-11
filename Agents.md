# GenZ College of Engineering — Portfolio Website

## Project

A college portfolio website for **GenZ College of Engineering**, built as a fully static site.

- **Frontend only** — HTML, CSS, and JavaScript. No backend, no database.
- **Hosted on GitHub Pages** — plain files at the repository root, no build step.

## Pages

- **Home** (`index.html`) — introduction, key college facts, featured departments, bus-service note.
- **About** (`about.html`) — college story, facts table, all 10 departments, campus/bus service.
- **Contact** (`contact.html`) — address, office details, and a contact form (front-end only; submits via the visitor's mail app because there is no backend).

Every page carries the same navigation bar in the header and a shared footer.

## College details

| Item | Detail |
| --- | --- |
| College name | GenZ College of Engineering |
| Place | Malasiya |
| Students | 5,000 |
| Departments / courses | 10 |
| Staff | 300 |
| Transport | College-owned bus service |

## Technologies

- HTML (semantic elements)
- CSS (custom properties / variables in `style.css`, no framework)
- JavaScript (small, dependency-free script in `script.js`)

## Rules

- Use **semantic HTML** (`header`, `nav`, `main`, `section`, `article`, `footer`, `address`, …).
- Put shared values in **CSS variables** in `style.css` (`:root`); do not hard-code colors/spacing per page.
- **No new packages without asking** — no npm dependencies, no frameworks. Web fonts load from Google Fonts with system-font fallbacks.
- Keep functions **short**; comment only genuinely tricky parts.
- **Never put API keys in frontend code** — no map/embed keys, no form-service keys.
- Respect accessibility basics: keyboard-visible focus, skip link, labelled form fields, `prefers-reduced-motion`.

## File structure

```
index.html    Home page
about.html    About page (incl. department list)
contact.html  Contact page (incl. form)
style.css     All styles + design tokens
script.js     Nav toggle, active page, counters, department filter, form validation
README.md     How to run / deploy on GitHub Pages, and content to replace
```

## Grill-me pass — decisions

Facts above come from the original Agents.md and are **not** re-asked. Round 1
decisions let the site be built; Round 2 (below) confirmed the wider choices.
Change any of them and the matching page is a one-file edit.

| # | Decision | Settled answer |
| --- | --- | --- |
| 1 | One-page anchors vs separate pages | Separate `index` / `about` / `contact` pages, matching "Home page, About page, Contact page" |
| 2 | Visual direction | Blueprint/drawing-office theme: deep blueprint navy, cool paper, machine teal, sparing safety amber |
| 3 | Exact phone / email / address | Clearly-marked placeholders — **replace before publishing** (see README). Confirmed in Round 2: keep placeholders until real details are supplied |
| 4 | Names of the 10 departments | Standard 10 engineering names, confirmed in Round 3 as the suitable list for this project; edit in `about.html` (and the Contact form list) if the real list differs |
| 5 | Photos / logo | Inline SVG drawing + text monogram, no external images to license or host. Confirmed in Round 2: keep the SVG drawing |
| 6 | Primary audience | Prospective students deciding where to study; clean code/structure underneath serves a project examiner secondarily |
| 7 | Place name | Keep "Malasiya" exactly as written in the original brief — do not invent a town or change the spelling |
| 8 | Real contact facts (Q9) | Suitable demo placeholders kept and clearly marked — real email/phone/address swap into `contact.html` + `script.js` when supplied (see README checklist); no invented "real" contacts |
| 9 | Admissions content (Q10) | Generic 3-step admissions process on About (`#admissions`); no invented eligibility criteria, fees, or dates — the admissions office confirms these per intake |
| 10 | Bus routes (Q11) | Routes A/B/C with generic campus stops on About; no invented towns or timings — the transport office confirms the full timetable |

## Deploying (GitHub Pages)

1. Push `index.html`, `about.html`, `contact.html`, `style.css`, `script.js` to a GitHub repository.
2. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
3. Choose the branch and `/ (root)`. The site is live at `https://<user>.github.io/<repo>/`.
