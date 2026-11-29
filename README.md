# Amanda Juvera — portfolio (React + Vite)

## Run it on your computer

You need [Node.js](https://nodejs.org) (version 18 or newer).

```bash
npm install      # once, downloads React and Vite
npm run dev      # starts the site at http://localhost:5173 and reloads as you edit
```

## Where things live

```
index.html                  page title, fonts, AJ tab icon
public/                     AJ tab icons (favicon.svg, favicon-32.png, apple-touch-icon.png)
src/
  content.js                ALL the words, English + Spanish, and your social links  ← edit text here
  art.js                    the bow, flower and wings as 0s and 1s
  icons.js                  LinkedIn and GitHub icon shapes
  styles.css                every style: colors, positions, phone layout
  App.jsx                   puts the page together; remembers language; opens/closes windows
  agent.js                  talks to the Ask me agent and runs the tool loop
  useAgent.js               keeps the chat; runs the agent's tool calls on the page
  assets/                   your photos (me.webp, back.webp)
  components/
    Name.jsx                "Amanda Juvera" sized to fill the width
    BinaryArt.jsx           draws 0/1 art and makes the digits flicker
    NavTabs.jsx             the four black bracket buttons
    Window.jsx              pop-up window: centered, draggable, X / Esc to close
    WindowContent.jsx       what's inside About, Work, Skills and Projects
    AskWindow.jsx           the [Ask me] chat window
    Footer.jsx              Español/English switch + social icons
    WingsCursor.jsx         the binary angel-wing cursor
```

Common edits:
- Change a sentence, job, project or skill: `src/content.js` (remember the Spanish version too).
- Move a button: the `#t-about`, `#t-work`, … rules in `src/styles.css` (percent of the page).
- Swap a photo: replace the file in `src/assets/` with one of the same name.

## The [Ask me] AI agent

The server part lives in `agent/` — see **agent/README.md** for how it works and how to set it up.
Until it's connected, the [Ask me] window says the assistant isn't connected yet.

## Put it online (GitHub Pages, free)

1. On GitHub, create a new repository named **amandajuvera.github.io**.
2. Upload this whole folder to it (or `git init`, `git add .`, `git commit`, `git push`).
   Don't upload `node_modules` or `dist` — `.gitignore` already skips them.
3. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Every push to `main` now builds and publishes the site automatically
   (`.github/workflows/deploy.yml`). It will be live at **https://amandajuvera.github.io**.

To check the production build locally: `npm run build` then `npm run preview`.
