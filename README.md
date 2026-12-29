# Disgustinglygudexperience

Project name: "The Compound". This project is a finished standalone 3D web experience (vanilla JS + three.js from unpkg via an importmap). I've attached the-compound.zip containing everything. Do NOT design, rewrite, refactor, convert to React, reformat or "improve" any of it — copy it byte-for-byte.

1. Unzip the attached the-compound.zip into public/compound/ so that these exist exactly as in the zip:
   - public/compound/index.html
   - public/compound/compound.css
   - public/compound/compound.js
   - public/compound/sm/*.jpg (18 images)
   - public/compound/me/*.jpg (4 images)
   Verify with cmp/sha that every file is identical to the zip contents.

2. In src/App.tsx (or the router file), make BOTH "/" and "/compound" immediately do window.location.replace('/compound/index.html') so anyone opening the site lands on the 3D page. Keep the catch-all 404 route.

3. Set the root index.html <title> to "The Compound — Nebyou Elias". Don't build any other pages, components or UI.

Reply with the list of files created/changed.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://disgustinglygudexperience.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e9c4ca7a-fdd7-4059-9801-814acf734241).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
