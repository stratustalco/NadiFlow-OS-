# Nadi Flow OS

India's Federated Community Protection and Essential Systems Intelligence Network.

This pilot extends the original NadiFlow application at commit `8ba5dfc494cd7701c2d747c01a477d7d175d7e79`. Open `index.html` for the device edition. The main navigation contains the six pilot branches. Privacy Policy and Terms and Conditions are available in the footer. Existing hash links such as `index.html#protocols` open the corresponding classic view.

## Deploy the device edition on Vercel

Extract the ZIP and upload all the extracted files to the GitHub repository root in one commit. Every required file is at the top level, including the browser libraries, map image, Mapbox handler, and tests. Keep the Vercel Root Directory at the repository root. Deploy the new Git commit. Vercel builds the device pages and routes /api/basemap to the Mapbox function. The local static build writes vercel-dist/ and works offline. The historical Kochi rainfall data is embedded in index.html.

This edition saves practice records in the current browser. Shared records and server-enforced roles require the separate API edition. The original GitHub upload omitted the source, Worker, migration and test directories used by the instructions below. Restore the complete authoring tree before building that edition.

### Mapbox and report ownership

In Vercel, open **Settings → Environment Variables** and add your Mapbox public token as `MAPBOX_PUBLIC_TOKEN` for Preview and Production. Redeploy after changing the setting. The national map uses Mapbox Dark with city markers. The classic map provides Mapbox hybrid, satellite and dark layers. The token stays in the server environment. Both maps have a fallback. Opening the HTML directly uses the fallback. If you enable account signup, allow your deployed site URL in the Supabase redirect settings.

For a local preview, put `MAPBOX_PUBLIC_TOKEN=your_public_token` in a private `.env` beside `package.json`, run `npm run build` and `npm start`, then open `http://127.0.0.1:4175`. Run `npm test` for the device edition checks.

Open a submitted report, select **Delete report**, and confirm **Delete permanently**. Signed-in reports belong to the account in its local browser workspace. For guests the browser profile is the owner, so people sharing one browser profile share the guest workspace. Demo records and older anonymous reports with no ownership record cannot be deleted. Deleting removes the local report and its history, including its entry in tracking. Previously downloaded exports are independent copies.

## Run the shared API edition

Use Node.js 22.13 or later. There are no package dependencies to install.

```sh
node build-worker.mjs
node server.mjs
```

Open `http://127.0.0.1:4175`. Changes persist in SQLite under `data/pilot.sqlite`. The loopback edition gives the person running the computer an operator workspace. Start with `node server.mjs --reporter` for a restricted citizen session. `PORT` and `NADI_DATA_DIR` configure the listening port and data folder. Use case IDs to track individual reports. The standalone HTML edition uses local browser storage and is intended for a single device. Clearing browser data removes that edition's records.

## Verify

```sh
node build-worker.mjs
node --test test/workflow.test.mjs
```

The tests exercise the Worker with a real in-memory SQLite adapter. The browser workflow covers the original map, protocol PDF, Q&A, new workflows and mobile navigation. The classic geographic tiles and optional web fonts need network access. The national map and historical rainfall chart use bundled assets.

## Foundation

The six audience workspaces use one incident model (`src/model.js`), one command validator and one shared API (`server/api.js`). The production artifact is an ES-module Worker. SQLite or the hosted D1 binding stores tenant-scoped revisions and an event history. Conditional writes protect concurrent edits. Request IDs prevent duplicate submissions after a retry. Source observations retain observation time, receipt time and evidence labels. Pilot records use state codes and named district, city and practice-locality fields. Locality names are exercise identifiers.

Hosted requests require a platform-authenticated identity. By default, each signed-in person has a separate private pilot namespace. To share a pilot, an administrator sets `NADI_MEMBERS` server-side, mapping stable platform user IDs to a tenant, an operator or reporter role, and an audit label. Unknown users are denied when a membership map is configured. Reporters see only their own submissions and cannot advance a case. This identity contract requires a trusted hosting platform that supplies the authenticated identifier. The loopback server sets its own identity and ignores caller identity headers.

## Data Connect

The bundle contains 72 synthetic records in 12 cities, device or API submissions, and 14 historical daily rainfall estimates for Kochi. Report types include water quality, rainfall, flooding, sanitation, air quality and aggregate clinic activity. Field priority requires a human judgement. The evidence-count queue counts distinct types observed in the same pilot locality. The scenario tool divides current workload by a supplied review capacity. Both methods expose their assumptions and limitations.

The historical source file is `sources/kochi-rainfall.json`. It contains the source URL, receipt time, provider version, units, dates, locations and original API response. Run `node scripts/import-rainfall.mjs` and rebuild to reimport the bounded archive. The importer checks the dates, location, units, timescale, count and fill values before replacing the snapshot. NASA's values are regional grid estimates. This source has no role in synthetic health assertions. [NASA POWER daily API](https://power.larc.nasa.gov/docs/services/api/temporal/daily/)

The national map uses a bundled Esri World Imagery satellite mosaic with Natural Earth reference labels. Expand the map to use scroll-wheel zoom. Borders follow the source's generalised cartographic representation. The original satellite map retains its attributed external tile sources. Third-party JavaScript libraries keep their original versions and licenses in `vendor`. [Natural Earth](https://www.naturalearthdata.com/)

## Integration and validation

See `INVENTORY.md` for the original repository audit and nine interoperability candidates. See `PHASE-REPORT.md` for implemented features, missing dependencies and phase status. A production pilot needs an institutional partner, approved data access, a reviewed role and geography policy, privacy and security review, operational monitoring and tested recovery. The software accepts practice observations only.

