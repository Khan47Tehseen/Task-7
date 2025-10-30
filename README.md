# Task 7 — Fetch and Display Data from a Public API

This small project uses the browser Fetch API to get user data from a public API and display it.

Files created
- `index.html` — main page with reload button and containers.
- `styles.css` — styles for cards and layout.
- `script.js` — fetch logic, rendering, error handling, reload.

How to open

- Option A (quick): Open `index.html` directly in Chrome (double-click the file or use File → Open).
- Option B (recommended for best fetch behavior): Serve with a tiny local server. From PowerShell in this folder run:

```powershell
python -m http.server 5500
```

then open http://localhost:5500 in Chrome.

What it does

- Fetches: `https://jsonplaceholder.typicode.com/users`.
- Displays: name, username, email, and address for each user.
- Shows a loading message while fetching.
- Handles errors (network/server) and shows a friendly message.
- Reload button refetches the data.

Testing network error handling

- Disable your network adapter or turn off Wi-Fi and click the Reload button. The page will show an error message.

Notes

- This uses the public JSONPlaceholder API which is for testing/demos. No auth required.

