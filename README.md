# Christmas Magic 2026 🎄

A personalised Christmas countdown and surprise website. Create a link for someone special and share it through WhatsApp or copy it anywhere.

## Features
- Personalised links using `?to=Name&from=Sender`
- Live countdown to December 25, 2026 (browser local time)
- Animated falling snow and festive decorations
- Christmas Day greeting and rotating wishes
- Original bell-like festive melody, played after the visitor taps the music button
- WhatsApp sharing and copy-link actions
- Responsive mobile and desktop layout

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Deploy to Vercel
Import this GitHub repository into Vercel. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`. No environment variables are required.

The countdown uses the visitor's device timezone. Music is started by a user interaction because browsers generally block audio autoplay.
