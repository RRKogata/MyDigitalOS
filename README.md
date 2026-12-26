# MyDigitalOS — Central Software Integration V1.0.0

A static, dependency-free personal software dashboard built with HTML5, CSS3 and vanilla JavaScript. Dark emerald analytics interface, with a light theme and Hindi/English UI.

## Run locally

1. Extract this ZIP. Open the `MyDigitalOS` folder in VS Code.
2. Open a terminal in that folder and run:
   ```bash
   python -m http.server 8000
   ```
   On Windows, use `py -m http.server 8000` if necessary.
3. Open `http://localhost:8000` in a browser.
   You may also try opening index.html directly, but browser storage for file:// URLs is browser-dependent; the local HTTP server is recommended.

## Add live software

Open a card's edit (✎) button or choose Set URL. Enter the actual HTTPS URL for your software, then Save software. The initial six shortcuts are examples and intentionally have no URL. Add any new shortcuts using Add software.

## Deploy on GitHub Pages

1. Create a new **public** GitHub repository named `MyDigitalOS` (GitHub Free supports public repositories for Pages).
2. Upload the contents of this folder, with `index.html` at the repository root (not nested in an extra folder). Commit to `main`.
3. Go to repository Settings → Pages → Build and deployment → Source: Deploy from a branch.
4. Select `main` and `/(root)`, and save.
5. Open the Pages URL shown by GitHub, typically `https://USERNAME.github.io/MyDigitalOS/`.
6. Configure your actual software URLs on the deployed site. Localhost and the GitHub Pages URL use separate browser storage.

No build process, external CDN, API key, or package installation is necessary to run the application.
GitHub Pages sites are public. Do not commit secrets, APIs, private data, or credentials to your repository.

## What works

- Dashboard summary and actual local launch-request history (7/14/30 days)
- Category distribution, search, category filtering and sorting
- Add, edit, delete, favorite and launch HTTP/HTTPS software URLs
- Recent launch activity; all history in Activity view
- Dark, light, system themes and Hindi/English interface
- Responsive sidebar, keyboard shortcut Ctrl+K / Cmd+K
- LocalStorage persistent data; export/import JSON backups and reset
- No remote server-health monitoring, remote usage duration tracking, synchronization or authentication. The configured URL indicator means only that a URL is set, not that the remote service is online.

## Structure

```
MyDigitalOS/
  index.html
  css/style.css
  js/app.js
  README.md
  tests/smoke.cjs
  tests/core.cjs
```

## Tests

Run `node tests/core.cjs` for dependency-free data and reference validation. The automated browser smoke test uses Playwright (test-only dependency). Start the local server on port 8000, then run `npm install --no-save playwright`, `npx playwright install chromium` and `node tests/smoke.cjs`. Optionally set `CHROME_PATH` to a system Chromium executable. Browser smoke test is supplied but could not run in the preparation environment due to the missing Chromium executable.

## Important storage notes

LocalStorage is device-, browser-, profile- and origin-specific. Clearing site data may erase your app list and launch records. Export backups in Settings regularly. Backup import replaces current workspace after confirmation and validates data. Only the most recent 10,000 launch requests are retained. Dashboard activity reflects launch requests from MyDigitalOS, not confirmed visits or session duration.
