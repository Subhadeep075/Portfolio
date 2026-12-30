# Portfolio - Subhadeep Pal

Personal portfolio website with four pages: Home, Resume, Portfolio and Contact. A fixed profile sidebar stays on the left while the page content changes on the right.

## Built with

- Angular 17 (NgModules) with server-side rendering and prerendering
- Swiper for the testimonials carousel
- Plain CSS, no UI framework

## Getting started

You need Node.js 18.13+ or 20.9+.

```bash
npm install
npm start            # dev server at http://localhost:4200
npm run build        # production build in dist/portfolio
npm run serve:ssr:portfolio   # run the built server-side rendered app
```

## Where to edit the content

| What | Where |
| --- | --- |
| Portfolio projects and case studies | `src/app/portfolio/projects.data.ts` |
| Testimonials (name, review, photo) | `testimonials` in `src/app/home/home.component.ts` |
| Sidebar details and social links | `src/app/profile/profile.component.ts` |
| Resume content | `src/app/resume/` |
| Images and project illustrations | `src/assets/` |
| Layout, colours and global styles | `src/app/app.component.css` and `src/styles.css` |

## Content rules

- Only real information: no invented metrics, clients or features.
- Company projects show public information only. No private source code, credentials or internal details.
- Testimonials are published with the permission of the person who wrote them.