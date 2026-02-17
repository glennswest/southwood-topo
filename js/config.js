/**
 * Map Configuration
 * Edit these values to change the property location and map behavior.
 */
const MAP_CONFIG = {
  // Property coordinates
  lat: 36.093214,
  lng: -85.583830,

  // Display info
  address: {
    line1: "4463 Southwood Ln",
    line2: "Cookeville, TN 38506",
    county: "Putnam County",
    elevApprox: "~1,100 ft",
  },

  // Initial map settings
  defaultZoom: 16,
  minZoom: 5,
  maxZoom: 20,

  // Tile layer definitions
  // maxNativeZoom = tile source's actual max; tiles stretch beyond that
  layers: {
    topo: {
      label: "Topo Map",
      url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
      attribution:
        '© <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)',
      maxNativeZoom: 17,
    },
    usgsTopo: {
      label: "USGS Topo",
      url: "https://basemap.nationalmap.gov/arcgis/rest/services/USGSTopo/MapServer/tile/{z}/{y}/{x}",
      attribution: "USGS The National Map",
      maxNativeZoom: 16,
    },
    usgsImageryTopo: {
      label: "USGS Imagery + Topo",
      url: "https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryTopo/MapServer/tile/{z}/{y}/{x}",
      attribution: "USGS The National Map",
      maxNativeZoom: 20,
    },
    satellite: {
      label: "Satellite",
      url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      attribution: "© Esri, Maxar, Earthstar Geographics",
      maxNativeZoom: 19,
    },
    street: {
      label: "Street Map",
      url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      attribution:
        '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxNativeZoom: 19,
    },
  },

  // Which layer to show on load (must match a key in layers above)
  defaultLayer: "topo",
};
