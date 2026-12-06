# Workout Tracker

A self-contained web app: open `index.html` from any web host and add it to your home screen.

## Put it online (pick one)

**GitHub Pages**
1. Create a new repository on github.com (for example `workouts`).
2. Upload every file in this folder to it (Add file > Upload files).
3. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`, Save.
4. After a minute your app is at `https://<your-username>.github.io/workouts/`.

**Netlify**
1. Sign in at app.netlify.com.
2. Sites > Add new site > Deploy manually, then drag this folder onto the page.
3. Netlify gives you an address; you can rename it in Site settings.

**Cloudflare Pages**
1. Sign in at dash.cloudflare.com > Workers & Pages > Create > Pages > Upload assets.
2. Drag this folder in and deploy.

It must be served over https for offline mode and installing to work. Opening the file straight from your computer works for a quick look, but won't install.

## Install on your phone
- iPhone (Safari): Share > Add to Home Screen.
- Android (Chrome): menu > Install app (or Add to Home screen).

## Your data
Workouts are saved on the device you use, in the browser. To move your history from the Claude version: in Claude open Me > Settings > Copy backup, then in this app open Me > Settings > Restore backup and paste it. Use "Download backup file" now and then to keep a copy safe.

## Updating
Replace `index.html` with a newer copy. If you change other files, bump `CACHE` in `sw.js` (for example `workouts-v2`) so phones pick up the change.
