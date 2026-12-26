# VECINA health StoryMap

This Leaflet story map shows health resources in Providence, Rhode Island. It is built on [HandsOnDataViz Leaflet Storymaps](https://github.com/HandsOnDataViz/leaflet-storymaps-with-google-sheets). [Open the live StoryMap](https://math-data-justice-collaborative.github.io/StoryMap/).

## Map data

The map reads the public `Options` and `Chapters` tabs of the VECINA HealthCare workbook. Their published URLs are configured in `google-doc-url.js`.

You can provide your own data through `csv/Options.csv` and `csv/Chapters.csv`. To use the Google Sheets API for a different workbook, set both `googleDocURL` and `googleApiKey` in a local `.env` file before building.

## Build and preview

Use Node.js 24 and run `npm ci` to install the locked build dependencies. Run `npm test` and `npm run build-prod`. Serve the repository over HTTP to preview `index.html`. GitHub Pages serves the checked-in `dist/bundle.js`.

### Create Your Own
See step-by-step tutorial in [Hands-On Data Visualization](https://HandsOnDataViz.org/leaflet-storymaps-with-google-sheets.html).

### Geocode your address data with Google Sheets add-on
To geocode (find latitude and longitude coordinates), we recommend installing the free Geocoding by SmartMonkey add-on for Google Sheets. Insert your addresses in place of the samples in the Geocoding Details tab, then use Add-Ons > Geocoding > Geocode Details menu. Learn more in [Hands-On Data Visualization](https://handsondataviz.org/geocode.html).

