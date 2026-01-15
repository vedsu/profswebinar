# ProfsWebinar (Demo Static Site)

A dummy responsive HTML/CSS/JS website template for a webinar company (profswebinar.com).
Built with Bootstrap 5 (CDN) + a little vanilla JS.

## Folder structure
- index.html
- css/styles.css
- js/app.js
- assets/*.svg (placeholder images)

## Run locally
Just open `index.html` in your browser.
(If your browser blocks some things, you can run a local server)

### Python
python -m http.server 8000

Then open: http://localhost:8000

## Deploy on AWS Amplify
- Push this folder to GitHub
- Amplify Hosting -> Host web app -> connect repo -> deploy
- No build step needed (static site)

## Notes
- Contact form + newsletter are demo-only (they show toasts).
- Replace SVGs in assets/ with your real images.
