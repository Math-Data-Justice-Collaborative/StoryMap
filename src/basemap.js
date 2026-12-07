function createBasemap(leaflet, provider) {
  const basemap = provider?.trim() || "OpenStreetMap.Mapnik";
  const maxZoom = 18;

  // The legacy CartoDB provider sends no API key, so use OpenStreetMap for it.
  if (
    basemap === "CartoDB" ||
    basemap.startsWith("CartoDB.") ||
    basemap === "OpenStreetMap" ||
    basemap === "OpenStreetMap.Mapnik"
  ) {
    return leaflet.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    });
  }

  return leaflet.tileLayer.provider(basemap, { maxZoom });
}

module.exports = createBasemap;
