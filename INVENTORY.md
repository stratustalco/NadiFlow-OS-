# Nadi Flow OS source inventory and integration research

## Existing application

The supplied GitHub checkout contains two tracked files, README.md and index.html. The application implements five client-side views, styles, records and scripts in one HTML document. This inventory covers commit 8ba5dfc494cd7701c2d747c01a477d7d175d7e79. A direct HTTPS GET to the supplied Vercel homepage returned HTTP 200. Its HTML matched the inspected source after normalising line endings and trimming whitespace. Vercel project administration returned HTTP 403. Private configuration and external service availability remain unverified. [Inspected source](https://github.com/stratustalco/NadiFlow_WebApp/blob/8ba5dfc494cd7701c2d747c01a477d7d175d7e79/index.html)

| Area | Source audit classification | Evidence and preservation priority |
| --- | --- | --- |
| Navigation and identity | Implemented in source | Preserve the hash views `#home`, `#map`, `#protocols`, `#agent` and `#about`, together with existing cross-links. The original uses Space Grotesk, dark navy, cyan highlights, violet and magenta accents. |
| Home | Interactive presentation with simulated observations | A draggable canvas globe and clickable markers use hard-coded records. A second canvas draws animated synthetic waveforms. The sensing status and numerical readouts need demo labels where they appear. |
| GIS | Interactive client implementation, third-party tiles required | MapLibre GL JS 5.3.0 renders source filters, location search, selectable signals, camera controls, 2D/3D switching and map-to-protocol navigation. Esri imagery, CARTO raster data and Terrarium elevation tiles are map inputs. They do not provide health or sensor observations. |
| Protocols and PDF | Implemented for simulated records | Severity-filtered cards use source-specific templates and generated authority names. jsPDF 2.5.1 exports a filtered report with a demonstration footer. No authority communication or delivery receipts appear in source. Preserve filtering, export, cross-links and provenance labels. |
| FAQ | Implemented preset interactions | The Agent view offers predefined questions and displays stored answers with timed animation. No model inference, factual retrieval, training pipeline or measured forecasting performance appears in source. |
| About, privacy and terms | Implemented static content; operational claims unverified | About identifies the data as simulated. Elsewhere the app describes live sensing, institutional sharing and matched authorities. Distinguish examples from independently approved integrations wherever a user might act on them. |
| Mobile and accessibility | Partially implemented in source | Breakpoints, touch controls, labelled map inputs, reduced-motion CSS and a keyboard-dismissable dialog are present. Full keyboard, screen-reader and device testing remain separate work. |
| Server, persistence and identity | Absent from the inspected repository | No application server, schema, migrations, role enforcement, organisation isolation, audit service, sensor ingestor or notification transport appears in the tree. A separate production service would require independent verification. |
| Production operations | Unavailable | No hosting configuration, build/test pipeline, backup evidence, SSO setup or monitoring configuration appears in the checkout. Directly loaded font, map and PDF libraries depend on third-party delivery. |

### Compatibility plan

Keep the hash dispatcher and its five destinations. Provide an additional entry to the incident workspace and a return path, then verify the original navigation, filters, simulated FAQ and PDF separately from new workflows. Keep fixture evidence out of real operational queues. Merging a later live adapter requires explicit source permission, an observation contract and a human reviewer. Production rollout requires the deployment owner and a verified staging baseline.

## Interoperability research

The following are candidate integration boundaries and design references. Connectivity, permission to process records and institutional participation each require separate verification. A pilot could let one participating district exchange a minimum aggregate observation and a verified action outcome. Each partner would retain ownership of its source records.

| Existing system | Relevant existing capability and proposed boundary |
| --- | --- |
| DHIS2 | Map an institution's authorised aggregate indicators, periods and organisation units through its documented Web API. Confirm indicator definitions and reconciliation rules before importing. [DHIS2 developer guidance](https://developers.dhis2.org/docs/integration/overview/) |
| WHO EIOS | Use its expert-reviewed open-source intelligence workflow as a reference for signal triage. Any transfer of EIOS-derived information would need an approved organisational channel. [WHO EIOS technology](https://www.who.int/initiatives/eios/eios-technology) |
| IDSP–IHIP | India already operates disease surveillance and investigation workflows. Request only authorised aggregate summaries and retain source-defined reporting geography. Designation of an outbreak stays with the authorised public-health authority. [Government of India surveillance guidance](https://idsp.mohfw.gov.in/WriteReadData/l892s/26811157771705560089.pdf) |
| NDMA SACHET | Link citizens to the official warning service. An approved adapter could preserve issuing authority, validity, target geography and source reference when relaying an official CAP alert. [SACHET portal](https://sachet.ndma.gov.in/) |
| Smart Cities ICCCs | City command centres already coordinate services including water, sanitation and mobility. A participating municipality could map its own case IDs and departmental assignments to an action record. [Government of India ICCC overview](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2288501&lang=1&reg=1) |
| CPCB | Continuous monitoring stations supply pollutant observations for air quality reporting. Preserve the station, original parameter, units, averaging window and completeness when an approved feed is supplied. [CPCB monitoring guidance](https://cpcb.nic.in/upload/NAAQS_2019.pdf) |
| India-WRIS | Rainfall, river levels and groundwater are candidates for the water-to-health workflow. Specify the station, time window, data rights and quality flags for each series. [Government of India WRIS overview](https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1643776&lang=2&reg=48) |
| NDEM | Its geospatial services support disaster management. Request only approved aggregate hazard layers with permission scope, vintage and geographic coverage. [NRSC user guide](https://ndem.nrsc.gov.in/documents/downloads/v4/user_manual_v4.pdf) |
| Virtual Singapore | Its geospatial digital twin illustrates the dependency on real mapping data. For a Nadi pilot, establish and evaluate the local 2D decision workflow before adding 3D. [GovTech Singapore overview](https://www.tech.gov.sg/technews/5-things-to-know-about-virtual-singapore/) |

## Validation needed

Assign a source owner and a human reviewer for every real feed. Agree on a geographic crosswalk, missing-value handling, deduplication and allowed retention before importing data. Compare time to verification, time to assignment, disposition accuracy and time to closure with a participating institution's existing process. Report incomplete records and unresolved cases in the denominators. Causal effect on illness or deaths requires a separate evaluation design.
