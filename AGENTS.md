@AGENTS.md

# hanzalah-profile (live source for hanzalah-seikhai.vercel.app)
Next.js 15 static export, React 19, Motion. JavaScript, not TypeScript.
Vercel project hanzalah-seikhai deploys every push to main. Scheduled tasks add notes to lib/posts.js and public/llms.txt.

## Where to edit (do not scan the whole repo)
- Text, links, services, projects, FAQ, SITE_URL: lib/site.js
- Blog notes: lib/posts.js (newest first). Each note also gets a line in public/llms.txt
- Colours, fonts, spacing: app/globals.css (:root tokens)
- Animations: components/Motion.jsx and the named section components
- Contact form: components/Contact.jsx (posts to Web3Forms, then goes to /thanks/)

## Commands
- npm run dev | npm run build (outputs out/)

## Rules
- Never show Karachi or Pakistan anywhere on the site
- Write changes straight into files, no zip files
- No em dashes or en dashes in site copy
