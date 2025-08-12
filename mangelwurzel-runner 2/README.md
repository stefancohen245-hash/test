# Mr. Mangelwurzel: The Game (starter)

Minimal endless runner built with React Three Fiber and Rapier. Keyboard first. Deploys cleanly to Vercel or Netlify.

## Local dev
```bash
npm i
npm run dev
```

## Deploy
- **Vercel**
  - New Project → Import this repo
  - Framework: **Vite**
  - Build Command: `npm run build`
  - Output Directory: `dist`
- **Netlify**
  - New site from Git → choose your repo
  - Build command: `npm run build`
  - Publish directory: `dist`

## Controls
- Left/Right: change lanes
- Up/Space: jump
- R: restart

## Notes
- Collectibles are sensors and add to score when touched.
- Obstacles end the run on collision.
- The world scrolls toward the player to simulate forward motion.
