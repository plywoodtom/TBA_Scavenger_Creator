# Time Bandit Studio Creator (PWA)

This repo contains the React creator UI for building scavenger/adventure games backed by Firebase Auth, Firestore, and Storage.

## Quick start (local testing)
1. **Install prerequisites**
   - Node.js 18+
   - npm (ships with Node)
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Run the dev server**
   ```bash
   npm run dev
   ```
   The app will be available at the URL shown in the terminal (defaults to `http://localhost:5173`).

## Firebase setup
The app is pre-configured with the Time Bandit Firebase project credentials in `src/App.jsx`. If you want to point at your own Firebase project:
1. Create a Firebase project and enable Email/Password authentication.
2. Create Firestore and Storage instances.
3. Replace the values in the `firebaseConfig` object at the top of `src/App.jsx` with your project settings.

## What to test
- **Auth**: Create an account or log in with email/password. A profile doc is written to Firestore on sign-up.
- **Game metadata**: Update title/description/game type/hint settings and confirm the auto-save indicator shows "Saving" then "Saved".
- **Puzzle builder**: Add different puzzle types (Trivia, Photo Check, Jigsaw, Word Find, Media Upload), edit their fields, and reorder them.
- **Uploads**: For Media Upload or Photo Check, attach a file and ensure the upload progress bar completes and the save state returns to "Saved".
- **Publish placeholder**: Map tab currently shows a placeholder message.

## Production build
To verify a production bundle:
```bash
npm run build
npm run preview
```
This builds to `dist/` and serves the optimized app locally.

## Troubleshooting
- If Firebase calls fail, confirm the browser console for auth/storage rules errors and that your network allows requests to Firebase domains.
- If styling looks plain, ensure the Tailwind CDN import in `src/styles.css` is not blocked by your network.

## Source control notes
- All files in this repo are already staged in Git; you only need to run `git commit` and `git push` to publish changes to your remote.
- The former `scavenger_creator.jsx` file has been fully migrated into `src/App.jsx`; there is no pending work or partial code left behind. If you pull the latest `work` branch, you already have the completed version with autosave, puzzle management, and upload flows.