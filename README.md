# Renold Stephen R — portfolio

React and Vite power the portfolio. Framer Motion handles the entrance, project changes, reading progress and chapter reveals. The kinetic sculpture is drawn locally and responds to pointer movement. Font files and project media ship with the site.

Run `npm ci` and `npm run dev` for local development. Run `npm test` and `npm run build` for release checks. To run the browser checks, start `npm run preview -- --port 4183` and run `node tests/browser.mjs` with Microsoft Edge installed.

Edit the public project inventory in src/content.json. Private intake stays under context/. Vercel builds the production site from the Vite configuration and serves dist/.

Design references: [Bruno Simon](https://bruno-simon.com/) for an interactive introduction and [Dennis Snellenberg](https://www.dennissnellenberg.com/work) for an immediately navigable work index. The sculpture, casebook and edition treatments were designed for this portfolio.
