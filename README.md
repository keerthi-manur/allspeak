# Allspeak: CS 6120 Final Prep

A gamified PWA with 94 study cards for the CS 6120 NLP final, narrated by Loki.

## Deploy to GitHub Pages

1. Create a repo (e.g. `allspeak`) and upload every file in this folder, keeping `icons/` as a folder.
2. Repo → Settings → Pages → Source: deploy from branch `main`, folder `/ (root)`.
3. Open `https://<your-username>.github.io/allspeak/`.
4. Phone: iPhone Safari → Share → Add to Home Screen. Android Chrome → menu → Install app.

## Turn on sync (about 10 minutes, once)

1. GitHub → Settings → Developer settings → Personal access tokens.
   - Classic token: tick only the **gist** scope.
   - Fine-grained token: Account permissions → **Gists: Read and write**. Leave everything else off.
2. In the app: Settings → paste the token → Connect. It creates a secret gist named `allspeak-cs6120-save.json`.
3. On your other device, paste the same token. It finds the same gist.

Progress syncs when you open the app, a few seconds after each card, and when you leave the app. Revoke the token after the exam.

A backup code (Settings → Copy my code) works without GitHub.

## How it works

- Cards come in priority order: midterm repairs and the most-tested topics first.
- Missed cards come back within a few cards and again the next day. Cards you get right come back after 1, 2, then 4 days.
- The daily target is set in Settings: 8 cards ≈ 1 hour, 15 ≈ 2 hours.
- XP unlocks levels and the seven chapters of the story.

## Editing cards

All cards are in `cards.js`, and Loki's lines are in `loki.js`. After you edit, bump `CACHE` in `sw.js` (e.g. `allspeak-v2`) so installed copies pick up the change.
