# plot-pi

Interactive canvas visualization of pi's digits on an Archimedean spiral. Static page, ES modules, no dependencies.

## Commands

- Test: `node --test` (no path argument)
- Serve: `python3 -m http.server` and open http://localhost:8000

## Layout

- `index.html`, `assets/styles.css`: page and controls
- `js/spiral.js`: pure layout, color and settings logic (tested)
- `js/pi.js`: 10,000 decimals of pi
- `js/main.js`: DOM, drawing, hover, PNG download
- `test/`: `node --test` suites

## Rules

- Keep logic that needs no DOM in `js/spiral.js` with a test.
- Pages deploy copies the files listed in `.github/workflows/deploy-pages.yml`: add new files there.
