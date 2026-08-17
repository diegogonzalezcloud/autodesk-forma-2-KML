# Forma Assets → KML

Static GitHub Pages compatible web app for exporting Autodesk Forma Build Assets to KML.

## Modes

### Manual XLSX → KML
- Reads the standard Forma Build Assets XLSX export entirely in the browser.
- Detects `B3F ID`, `Name`, `Description`, `Latitude`, `Longitude`.
- `Latitude` and `Longitude` are required custom attributes.
- `B3F ID` is the Asset ID used in Forma URLs.
- Only **Project ID** is required when direct Forma URLs are enabled.
- Direct links use: `https://acc.autodesk.com/build/assets/projects/{projectId}/assets?assetId={assetId}`.
- The **Do not create Autodesk Forma URLs** checkbox produces a KML without Forma URLs and removes the Project ID requirement.
- Generates enriched KML `ExtendedData`.

### APS direct read → KML
- GitHub Pages / browser-only architecture.
- OAuth 3-legged PKCE; no client secret.
- User supplies the public APS SPA Client ID and a Project ID in this prototype.
- Reads project Assets and builds a selectable category/asset tree.
- Optional filter: **Show only categories with Latitude / Longitude**.
- Assets without valid coordinates cannot be selected for KML.
- Read-only in this iteration: no Assets/categories/custom attributes are created or updated yet.

## Native fields identified from the supplied clean export

`B3F ID`, `Name`, `Category`, `Description`, `Location`, `Status`, `Barcode`, `System Names`.

Everything else in the supplied Rail export is treated as a custom attribute. `Latitude` and `Longitude` are custom attributes.

## APS setup

Create an APS Single-Page App and configure the exact GitHub Pages URL as callback. The app uses OAuth v2 authorization code with PKCE and requests `data:read` for the read-only prototype.

The current reader uses:

`GET /construction/assets/v2/projects/{projectId}/assets`

The API endpoints planned for the next write-enabled phase are documented in [`APS_API_REFERENCE.md`](APS_API_REFERENCE.md).

## About

Developed by Diego González Pascual (https://www.linkedin.com/in/diegogonzalezpascual/) with help from ChatGPT.

## GitHub Pages

Copy all files in this folder to a repository root and enable Pages from the branch root. No server or build step is required.

SheetJS 0.18.5 is loaded from jsDelivr for XLSX parsing.


## Testing APS without localhost

Do not open `index.html` directly with the `file://` protocol for APS authentication. Deploy the folder to an HTTPS static host such as GitHub Pages and use that exact published page URL as the callback URL in the APS application.

Example:

`https://YOUR-GITHUB-USER.github.io/YOUR-REPOSITORY/`

Register the exact same URL in the APS app callback list (including the repository path and trailing slash when applicable). Then open that hosted URL, enter the public APS Client ID, and start the PKCE sign-in. No client secret is required or stored in this repository.
