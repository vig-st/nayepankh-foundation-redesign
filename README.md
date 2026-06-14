# NayePankh Foundation Website

A complete, responsive multi-page NGO website built with HTML, CSS, and vanilla JavaScript.

## Pages

| Page | File | Features |
|------|------|----------|
| Home | `index.html` | Hero with CTAs, animated impact stats, programs preview, testimonials carousel, newsletter |
| About | `about.html` | Mission, icon cards, timeline, values, success stories |
| Programs | `programs.html` | Filterable initiative cards with modal details |
| Volunteer | `volunteer.html` | Registration form with validation and localStorage demo |
| Gallery | `gallery.html` | Category filters, lightbox with keyboard navigation |
| Events | `events.html` | Interactive calendar and upcoming events list |
| Contact | `contact.html` | Contact form, info cards, Google Maps embed |

## Features

- Dark mode with localStorage persistence
- Mobile-responsive hamburger navigation
- Scroll reveal animations (Intersection Observer)
- Animated impact counters
- Newsletter, volunteer, and contact forms (client-side validation)
- Interactive gallery lightbox
- Event calendar with month navigation

## Getting Started

Open `index.html` in a browser, or serve locally:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Project Structure

```
intern/
├── index.html
├── about.html
├── programs.html
├── volunteer.html
├── gallery.html
├── events.html
├── contact.html
├── css/styles.css
├── js/
│   ├── main.js
│   ├── animations.js
│   ├── counters.js
│   ├── forms.js
│   ├── gallery.js
│   └── calendar.js
└── README.md
```

## Deployment

Deploy the entire folder to GitHub Pages, Netlify, or any static hosting — no build step required.
