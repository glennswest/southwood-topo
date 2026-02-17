# Topographic Map — 4463 Southwood Ln, Cookeville TN

Interactive topographic map viewer built with [Leaflet](https://leafletjs.com/) and USGS/OpenTopoMap tile services. Zero build step — pure HTML, CSS, and vanilla JS.

![Topo Map Screenshot](assets/screenshot.png)

## Features

- **OpenTopoMap** layer with contour lines and elevation data
- **USGS Imagery + Topo** hybrid overlay
- **Esri Satellite** imagery
- **OpenStreetMap** street view
- Pulsing property marker with popup
- Live cursor coordinate readout
- Imperial + metric scale bar
- Dark theme UI
- Fully responsive

## Quick Start

```bash
# Clone and open — no build tools required
git clone https://github.com/YOUR_USERNAME/topo-map.git
cd topo-map

# Option A: just open the file
open index.html            # macOS
xdg-open index.html        # Linux
start index.html           # Windows

# Option B: local server (avoids CORS issues with some tile providers)
python3 -m http.server 8000
# → http://localhost:8000
```

## Customization

All map settings live in [`js/config.js`](js/config.js):

| Setting | Description |
|---------|-------------|
| `lat` / `lng` | Property coordinates |
| `address` | Display address, county, elevation |
| `defaultZoom` | Initial zoom level (1–18) |
| `layers` | Tile layer definitions (URL template, attribution, maxZoom) |
| `defaultLayer` | Which layer loads first |

To point the map at a different property, edit the coordinates and address in `config.js`. Everything else updates automatically.

### Adding a New Tile Layer

Add an entry to `layers` in `config.js`:

```js
myLayer: {
  label: "My Custom Layer",
  url: "https://tiles.example.com/{z}/{x}/{y}.png",
  attribution: "© Example",
  maxZoom: 18,
},
```

The layer switcher UI is generated dynamically — no HTML changes needed.

## Project Structure

```
topo-map/
├── index.html          # Main page
├── css/
│   └── style.css       # All styles (dark theme, Leaflet overrides, responsive)
├── js/
│   ├── config.js       # Map settings — coordinates, layers, address
│   └── map.js          # Leaflet initialization, controls, interactions
├── assets/             # Screenshots, favicons, etc.
├── LICENSE
└── README.md
```

## Tile Sources

| Layer | Provider | Notes |
|-------|----------|-------|
| Topo Map | [OpenTopoMap](https://opentopomap.org/) | Contour lines from SRTM/ASTER DEM data. CC-BY-SA. Max zoom 17. |
| USGS Imagery + Topo | [USGS National Map](https://basemap.nationalmap.gov/) | Aerial imagery with USGS topo overlay. |
| Satellite | [Esri World Imagery](https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9) | High-res aerial/satellite imagery. |
| Street Map | [OpenStreetMap](https://www.openstreetmap.org/) | Community-maintained street data. |

## Hosting on GitHub Pages

1. Push to a GitHub repo
2. Go to **Settings → Pages**
3. Set source to **Deploy from a branch** → `main` / `/ (root)`
4. Your map will be live at `https://glennswest.github.io/southwood-topo/`

## License

MIT — see [LICENSE](LICENSE).
