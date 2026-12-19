# Nilanjan Dutta — Portfolio (React)

Vite + React 19 + Framer Motion. Dark / neon-green design with animated globe hero, scroll-reveal sections, project & certificate modals and résumé preview.

## Run
```powershell
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # serve the production build
```
Deploys as-is on Vercel / Netlify (build: `npm run build`, output: `dist`).

## Where to edit your content
| What | File |
|---|---|
| Name, bio, email, links, roles, stats, "open to…" status text | `src/data/site.js` |
| Projects (add/remove cards, links, cover image) | `src/data/projects.js` |
| Skills (icons come from react-icons) | `src/data/skills.js` |
| Certifications | `src/data/certifications.js` |
| Experience timeline | `src/data/experience.js` |
| Colours / accent | CSS variables at the top of `src/styles.css` (`--accent`) |
| Images, certificates, résumé PDF | `public/assets/...` |

To add a project: copy an object in `projects.js`, drop the image in `public/assets/images/`, set `cover`. For logo-style covers add `fit: 'contain'` and `bg: '#hex'`.
