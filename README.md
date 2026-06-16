# Digital Media Hawkers — Neo-Terminal Edition

Pure HTML/CSS/JS multi-page website built on the Neo-Terminal Blueprint design system (dark void background, cyan glow, scanlines, animated wireframe "Active Core").

## Run
Just open `index.html` in any modern browser. No build step.

For best results (so the brand SVGs and JS modules load cleanly), serve with any static server:

```
npx serve .
# or
python3 -m http.server 8000
```

## Pages
- index.html (Home + Active Core)
- about.html
- services.html
- platforms.html
- cases.html
- contact.html

## Structure
- css/style.css — full design system
- js/main.js    — scroll reveal, tilt, form, ticker
- js/core.js    — animated glowing wireframe sphere on canvas
- assets/brands — partner logos (SVG)
- assets/images — section imagery
