# The Compound

An interactive 3D virtual art gallery by Nebyou Elias, inspired by the architecture and communal spaces of Ethiopia.

**[Explore the live experience](https://disgustinglygudexperience.lovable.app/compound/index.html)**

## About

The Compound recreates an outdoor gallery in a village of gojo bets. Visitors can walk through the village, discover artworks, visit the market, sit for coffee, create paintings, and explore a shared digital space. The project combines visual art, cultural storytelling, and browser-based 3D interaction.

The wider aim is to lower the barriers for independent artists to create immersive, culturally relevant exhibition experiences on the web, without relying on a dedicated physical gallery or a native application.

## Features

- Interactive 3D village and artwork discovery
- Keyboard, mouse, and mobile joystick navigation
- Real-time visitor presence and wave interactions
- Visitor painting and exhibition tools
- Art print discovery and ordering flows
- Artist administration tools

## Technology

- Vanilla JavaScript, HTML and CSS for the standalone experience
- Three.js for browser-based 3D rendering
- TanStack Start and TypeScript for the hosting application
- Supabase for data, storage, authentication and realtime interactions

## Development

Clone the repository and install the dependencies using Bun (the project includes a Bun lockfile):

```sh
git clone https://github.com/feverprince101/disgustinglygudexperience.git
cd disgustinglygudexperience
bun install
bun run dev
```

Open the local URL printed by the development server and visit `/compound/index.html`. Backend-dependent features require your own configured Supabase project; do not use production service-role credentials in the browser.

## Project structure

- `public/compound/` — standalone 3D experience, styling, scripts and art assets
- `src/` — application and hosting routes
- `supabase/` — backend configuration and related files
- `drizzle/` — database migration files

## Status and contributions

The Compound is an independently maintained project with a live prototype. Contributions, suggestions and bug reports are welcome when the repository is opened for public collaboration. Please do not include personal visitor data, private credentials or production database information in issues or pull requests.

## Artwork and licensing

Original artworks, photographs and branding are not automatically licensed for reuse. A separate software license and asset usage policy should be established before public redistribution of the project.
