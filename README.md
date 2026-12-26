# Study123 site
- `content.mjs` Maths lessons, `science.mjs` Science lessons, `ip1maths.mjs` Integrated Programme Year 1 Maths, `ip1science.mjs` Year 1 Science. PSLE lessons are kept but only built with `PSLE=1`. Add a level or subject in `build.mjs` (`subjects`).
- `node test.mjs` recomputes maths answers; `node build.mjs` writes `dist/` (the site to deploy) and `preview/index.html` (one-file preview).
