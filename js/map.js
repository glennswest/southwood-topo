/**
 * Topo Map — Main Application
 * Initializes the Leaflet map, layers, marker, and UI controls.
 * Reads all settings from MAP_CONFIG (config.js).
 */
(function () {
  "use strict";

  const { lat, lng, address, defaultZoom, minZoom, maxZoom, layers, defaultLayer } = MAP_CONFIG;

  // ── Map Instance ────────────────────────────────────────────
  const map = L.map("map", {
    center: [lat, lng],
    zoom: defaultZoom,
    minZoom: minZoom,
    maxZoom: maxZoom,
    zoomControl: true,
  });

  // ── Tile Layers ─────────────────────────────────────────────
  const tileLayers = {};
  for (const [key, cfg] of Object.entries(layers)) {
    tileLayers[key] = L.tileLayer(cfg.url, {
      maxNativeZoom: cfg.maxNativeZoom,
      maxZoom: maxZoom,
      attribution: cfg.attribution,
    });
  }

  // Add default layer
  tileLayers[defaultLayer].addTo(map);
  let activeLayerKey = defaultLayer;

  // ── Property Marker ─────────────────────────────────────────
  const markerIcon = L.divIcon({
    className: "property-marker",
    html: '<div class="marker-pulse"></div><div class="marker-dot"></div>',
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });

  const marker = L.marker([lat, lng], { icon: markerIcon }).addTo(map);
  marker.bindPopup(
    `<div class="popup-content">
      <strong>${address.line1}</strong><br>
      <span class="popup-city">${address.line2}</span><br>
      <span class="popup-coords">${lat.toFixed(4)}°N, ${Math.abs(lng).toFixed(4)}°W</span>
    </div>`
  );

  // ── Layer Switcher ──────────────────────────────────────────
  const controlEl = document.getElementById("layer-control");

  for (const [key, cfg] of Object.entries(layers)) {
    const btn = document.createElement("button");
    btn.className = "layer-btn" + (key === defaultLayer ? " active" : "");
    btn.dataset.layer = key;
    btn.textContent = cfg.label;
    controlEl.appendChild(btn);
  }

  controlEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".layer-btn");
    if (!btn) return;
    const key = btn.dataset.layer;
    if (key === activeLayerKey) return;

    map.removeLayer(tileLayers[activeLayerKey]);
    tileLayers[key].addTo(map);
    activeLayerKey = key;

    controlEl.querySelectorAll(".layer-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });

  // ── Info Panel ──────────────────────────────────────────────
  document.getElementById("info-address").innerHTML = `${address.line1}<br>${address.line2}`;
  document.getElementById("info-county").textContent = address.county;
  document.getElementById("info-elev").textContent = address.elevApprox;

  // ── Header Coordinates ──────────────────────────────────────
  document.getElementById("coord-badge").textContent =
    `${lat.toFixed(4)}°N  ${Math.abs(lng).toFixed(4)}°W`;

  // ── Scale Bar ───────────────────────────────────────────────
  L.control.scale({ imperial: true, metric: true, position: "bottomright" }).addTo(map);

  // ── Cursor Coordinate Readout ───────────────────────────────
  const cursorCoords = document.getElementById("cursor-coords");
  if (cursorCoords) {
    map.on("mousemove", (e) => {
      cursorCoords.textContent =
        `${e.latlng.lat.toFixed(5)}°N, ${Math.abs(e.latlng.lng).toFixed(5)}°W`;
    });
    map.on("mouseout", () => {
      cursorCoords.textContent = "—";
    });
  }
})();
