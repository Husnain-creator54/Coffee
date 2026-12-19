# Beanora | Coffee Shop Website

A fast, modern and fully responsive website for a coffee shop, built with plain **HTML, CSS and JavaScript** and deployed on **Vercel**.

**Live demo:** [beanora-coffee-kohl.vercel.app](https://beanora-coffee-kohl.vercel.app/)

![Beanora hero section](screenshots/site-preview.png)

---

## Performance

Lighthouse results (mobile, slow 4G throttling):

| Performance | Accessibility | Best Practices | SEO |
|:---:|:---:|:---:|:---:|
| **100** | **98** | **96** | **100** |

| Metric | Result |
|---|---|
| First Contentful Paint | 0.9 s |
| Largest Contentful Paint | 1.5 s |
| Total Blocking Time | 0 ms |
| Cumulative Layout Shift | 0.015 |
| Speed Index | 1.5 s |

![PageSpeed Insights mobile result](screenshots/pagespeed-mobile.png)

![PageSpeed Insights metrics](screenshots/pagespeed-metrics.png)

---

## Features

- Responsive design for mobile, tablet and desktop
- Hero section with a clear call to action
- Signature drinks menu with price cards
- "Our Story" section and a mobile app promo with a CSS phone mockup
- Contact and table-reservation form powered by Formspree
- Smooth scrolling, subtle animations, and support for `prefers-reduced-motion`
- Accessible: semantic HTML, alt text, form labels, readable colour contrast

## Screenshots

| Menu | App section |
|---|---|
| ![Menu section](screenshots/menu.png) | ![App section](screenshots/app.png) |

![Contact section and footer](screenshots/contact.png)

---

## Built with

- **HTML5**: semantic structure
- **CSS3**: Flexbox, Grid, custom properties, animations, media queries
- **JavaScript**: small UI enhancements
- **Google Fonts**: Playfair Display and Inter, loaded without blocking render
- **Formspree**: contact form handling
- **Vercel**: hosting with automatic deploys from GitHub

## Optimisations

- Hero image is preloaded and marked `fetchpriority="high"`
- All other images use `loading="lazy"` with explicit `width` and `height` to avoid layout shift
- Google Fonts load asynchronously with `font-display: swap`
- JavaScript is loaded with `defer`
- SEO basics: title, meta description, canonical URL, Open Graph tags, `robots.txt` and `sitemap.xml`

## Project structure

```
.
├── index.html
├── style.css
├── script.js
├── robots.txt
├── sitemap.xml
├── image/          # menu, story and contact images
└── screenshots/    # images used in this README
```

## Run locally

```bash
git clone https://github.com/Husnain-creator54/Coffee.git
cd Coffee
```

Then open `index.html` in your browser. No build step or dependencies are needed.

## Deployment

Every push to the `main` branch is deployed automatically by Vercel.

---

## Author

**Husnain**
[GitHub](https://github.com/Husnain-creator54) 

Available for freelance website projects. Feel free to get in touch.
