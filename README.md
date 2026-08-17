# Autodesk Forma Build Assets to KML

A lightweight, browser-based utility for converting an **Autodesk Forma Build Assets table export (`.xlsx`)** into a **KML file** that can be imported into Google Earth.

The application is intentionally simple and static. It runs entirely in the browser and is suitable for hosting with **GitHub Pages**.

## Try it

**Live web app:**  
[https://diegogonzalezcloud.github.io/autodesk-forma-2-KML/](https://diegogonzalezcloud.github.io/autodesk-forma-2-KML/)

**Completed Google Earth example generated from the sample XLSX:**  
[Open the example in Google Earth Web](https://earth.google.com/web/@51.88583269,-8.36909047,0.27287977a,29662.61600895d,30y,0h,0t,0r/data=CgRCAggBMikKJwolCiExNjVZX21uNno5SHRmNnVKbU13MXREYy1rTlFGUGpnci0gAToDCgEwQgIIAEoICLCK4Y0FEAE)

## Workflow

The current version implements the manual workflow:

**Autodesk Forma Build Assets → XLSX export → Asset2KML → KML → Google Earth**

No Autodesk Platform Services (APS) connection is required.

## Requirements

Assets that need to be geolocated must contain two custom attributes:

- `Latitude`
- `Longitude`

These attributes are **not native Autodesk Forma Build Assets fields**, so they must be created as custom attributes before exporting the Asset table.

It is recommended to configure both attributes as **Numeric** fields and use decimal-degree coordinates.

### 1. Configure Latitude and Longitude

Create the `Latitude` and `Longitude` custom attributes in the relevant Asset categories.

![Latitude and Longitude custom attributes configured as Numeric fields](https://raw.githubusercontent.com/diegogonzalezcloud/autodesk-forma-2-KML/main/docs/images/Build_assets_1.png)

### 2. Populate the Assets

Enter the appropriate latitude and longitude values for the Assets that need to be represented in Google Earth.

![Assets in Autodesk Forma Build Assets](https://raw.githubusercontent.com/diegogonzalezcloud/autodesk-forma-2-KML/main/docs/images/Build_assets_2.png)

### 3. Export the Asset table

From Autodesk Forma Build Assets, export the Asset table as an Excel (`.xlsx`) file.

An example input file is included in this repository:

[`Asset detail - export Rail.xlsx`](docs/examples/Asset%20detail%20-%20export%20Rail.xlsx)

The example contains Assets with the required `Latitude` and `Longitude` custom attributes.

## Using Asset2KML

Open the [live Asset2KML application](https://diegogonzalezcloud.github.io/autodesk-forma-2-KML/) and load the XLSX exported from Autodesk Forma Build Assets.

The application automatically detects the main fields, including:

- `B3F ID`
- `Name`
- `Description`
- `Latitude`
- `Longitude`

`B3F ID` is used as the Autodesk Forma Build Asset ID.

### Autodesk Forma Asset links

Optionally, provide the Autodesk Forma **Project ID**. Asset2KML will use the Project ID together with the `B3F ID` from the exported table to create a direct link to each Asset:

```text
https://acc.autodesk.com/build/assets/projects/{projectId}/assets?assetId={assetId}
```

The Project ID can be obtained from the Autodesk Forma Build URL.

If links back to Autodesk Forma are not required, select:

**Do not create Autodesk Forma URLs**

In that case, no Project ID is required.

### 4. Select the KML attributes

Choose which Asset attributes should be included in the generated KML as `ExtendedData`.

This makes it possible to carry additional Asset information into Google Earth, including native fields and custom attributes.

![KML attribute selection](https://raw.githubusercontent.com/diegogonzalezcloud/autodesk-forma-2-KML/main/docs/images/app1.png)

### 5. Preview and select Assets

The Preview & Selection area displays the Assets that have valid coordinates.

You can:

- scroll through the complete list;
- filter Assets by name;
- select or deselect individual Assets;
- select or deselect all currently visible Assets.

Only selected Assets are included in the generated KML.

![Asset preview and selection](https://raw.githubusercontent.com/diegogonzalezcloud/autodesk-forma-2-KML/main/docs/images/app2.png)

### 6. Generate the KML

Generate and download the KML file.

An example output generated from the sample XLSX is included in the repository:

[`Forma_Build_Assets.kml`](docs/examples/Forma_Build_Assets.kml)

You can also inspect the completed result directly in Google Earth Web:

[Open the completed Google Earth example](https://earth.google.com/web/@51.88583269,-8.36909047,0.27287977a,29662.61600895d,30y,0h,0t,0r/data=CgRCAggBMikKJwolCiExNjVZX21uNno5SHRmNnVKbU13MXREYy1rTlFGUGpnci0gAToDCgEwQgIIAEoICLCK4Y0FEAE)

## Import into Google Earth

The generated KML can be imported into Google Earth.

In **Google Earth Web**, use:

**File → Import file**

Each selected Asset is represented as a Placemark at its `Latitude` / `Longitude` position. The Placemark can contain the Asset name, description, selected attributes and, when enabled, a direct link back to the corresponding Asset in Autodesk Forma Build.

![Generated KML displayed in Google Earth](https://raw.githubusercontent.com/diegogonzalezcloud/autodesk-forma-2-KML/main/docs/images/GEarth_1.png)

The generated KML has also been designed to work with **Google Earth Pro desktop**.

## Example files

The repository contains a complete input/output example:

| File | Purpose |
| --- | --- |
| [`Asset detail - export Rail.xlsx`](docs/examples/Asset%20detail%20-%20export%20Rail.xlsx) | Example Autodesk Forma Build Assets table export |
| [`Forma_Build_Assets.kml`](docs/examples/Forma_Build_Assets.kml) | Example KML generated from the Asset export |
| [Google Earth Web example](https://earth.google.com/web/@51.88583269,-8.36909047,0.27287977a,29662.61600895d,30y,0h,0t,0r/data=CgRCAggBMikKJwolCiExNjVZX21uNno5SHRmNnVKbU13MXREYy1rTlFGUGpnci0gAToDCgEwQgIIAEoICLCK4Y0FEAE) | Completed visualization generated from the sample workflow |

Together, these resources can be used to understand and test the complete workflow without preparing a separate Autodesk Forma Build dataset.

## Privacy and deployment

Asset2KML is a client-side web application.

The XLSX file is processed in the user's browser. The application does not require a backend or database and can be hosted as a static site using GitHub Pages.

**Published application:**  
[https://diegogonzalezcloud.github.io/autodesk-forma-2-KML/](https://diegogonzalezcloud.github.io/autodesk-forma-2-KML/)

## Language

The application supports:

- English — default
- Spanish

Use the language control in the application header to switch between them.

## About

Developed by **Diego González Pascual** with help from ChatGPT.

[Diego González Pascual on LinkedIn](https://www.linkedin.com/in/diegogonzalezpascual/)

## Current scope

The current release focuses exclusively on:

**Autodesk Forma Build Assets XLSX → KML**

Direct Autodesk Platform Services (APS) integration and KML-to-Assets workflows are intentionally outside the scope of this version.
