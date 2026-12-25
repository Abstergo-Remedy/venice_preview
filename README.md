# Venice Forge

The walkthrough does not call a model. The media studio at `/studio` does: paste a Venice inference key, and the site forwards image and video requests. The key stays in that tab and is not saved. Forge does not sell a plan. Venice bills live jobs.

Open the live page and use the walkthrough or the media studio. `offline/index.html` is the walkthrough only. Keep the JPG and SVG files beside that file. Source, pricing and community links leave the demo when clicked.

## Try the studio

1. Pick a Chat question, save it, then choose an earlier line in History. History revisits that turn. It does not copy it onto the end.
2. Reopen a saved line from Prompt Library.
3. Select a gallery image, crop and look. Switch to Characters and choose a scene.
4. Open Motion & sound to queue a sample brief. The voiceover uses the character and scene you picked. The queue holds five samples.
5. Workflows uses the current scene, artwork and medium. Changing those selections starts the step preview over.
6. Search the feature index for “lorebooks”. It searches this page, not a desktop manual.
7. In Settings, change theme or check session counts. Reset demo clears the tab state. Older notes stored by a previous version of this site are not read or deleted.

## Development

Use Node 22.13+ and npm in the project root.

```sh
npm ci --ignore-scripts
npm run dev
```

The dev script listens on all interfaces. Use a trusted network.

```sh
npm run typecheck
npm run lint
npm test
npm run offline
npm run build
```

Leave `DATABASE_URL` unset for the demo. Keep `.grok/app-env.json`, `startup.sh`, the Vite and Nitro configuration, server middleware, and the app-data and auth modules together.

## What this update changed

The previous page was a pricing brochure with a local email note. This update replaces it with the studio walkthrough.

- Fixed prices and the email note are gone. API & pricing now explains who bills what, then links to Venice’s current rates. No signup is implied.
- History used to append a duplicate when you picked an earlier draft. It now moves the view to that draft.
- Studio CSS is scoped to the page so it does not restyle the host chrome.
- Artwork is requested from the site root in the app, and from the file’s own folder in the offline bundle.
- The feature list still names desktop tools the sample does not fully run. The page says so above the grid.

## Release limits

No remote database migration or desktop packaging is part of this page. Live media calls need your own Venice key. Confirm artwork rights before commercial distribution.
