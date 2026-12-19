# Victor Wanga Opemba: Geospatial Portfolio (Redesigned Multi-Page Atlas)

Static hybrid multi-page geospatial portfolio designed for GitHub Pages deployment, presenting authentic cartographic outputs, transparent academic disclaimers, and separated links to the public **Geospatial Works** repository (`https://github.com/opembawanga/victor-wanga-geospatial-works`).

## Directory Structure

```text
portfolio/
  index.html                     # Home page
  projects/
    index.html                   # Projects index
    lapsset.html                 # LAPSSET EIA spatial baseline case study
    seaguard.html                # SeaGuard Kilifi case study (maturity timeline)
  maps/
    index.html                   # Filterable 11-plate gallery + accessible lightbox
  capabilities/
    index.html                   # Merged GIS/RS/Stack + developing focus areas
  resources/
    index.html                   # Public Geospatial Works repo guide
  about/
    index.html                   # Education & project timeline
  contact/
    index.html                   # Email, LinkedIn ("Victor Wanga Opemba"), GitHub, Works repo
  assets/
    css/styles.css               # Cartographic atlas design system
    js/main.js                   # Mobile nav, gallery filters, keyboard lightbox
    images/maps/                 # 11 optimised WebP display derivatives (1400x990)
    maps/                        # 11 full-resolution original PNGs (3507x2480)
    seaguard_kilifi_spatial_map.png  # Preserved root-assets copy for link compatibility
  README.md
```

## Key Content & Design Updates

- Distinctive cartographic palette (chart-paper off-white `#f4f1ea`, ink navy `#0f2336`, bathymetric blue `#1b5e7a`, mangrove green `#265c4b`, survey orange `#c04e2b`) with atlas serif headings, clean sans-serif body, and monospace CRS/metadata typography.
- **Optimised Imagery:** All 11 full-resolution PNGs (`3507x2480`, `12.01 MB` total) are preserved for download while `1400x990` WebP derivatives (`0.88 MB`, `92.7%` smaller) power fast page rendering.
- **Technical Corrections Applied:**
  - `20` PyQGIS and `4` GEE scripts explicitly identified as **Reconstructed Reference Implementations** and linked to actual paths in `victor-wanga-geospatial-works` (`pyqgis/`, `gee-javascript/`, `gdal-ogr/`, `documentation/`).
  - Go Blue dataset correctly labelled as **benthic habitat classification** (`2,991.89 ha`), not mangroves.
  - Duplicated figure numbers resolved via sequential **Plate 01 to Plate 11** numbering while preserving original printed labels for provenance.
  - Sentinel-2 documented window (`1 October to 2 December 2026`) preserved with an explicit **2025 vs 2026 verification notice**.
  - GPX-to-polygon field mapping described accurately with explicit note that no public GPX-to-polygon script is currently in `victor-wanga-geospatial-works`.
  - GeoAI and Web GIS presented honestly as developing/career focus areas.
  - SeaGuard Kilifi maturity separated cleanly between completed georeferencing, early SOS simulation, prototype discussions, and unperformed operational deployment.
  - LinkedIn visible text set strictly to **Victor Wanga Opemba**.

## Local Preview & Manual GitHub Replacement Instructions

1. Extract `victor-wanga-geospatial-portfolio-redesigned.zip` locally.
2. Preview locally with `python3 -m http.server 8000` inside the extracted folder and open `http://localhost:8000`.
3. Inspect all pages, map filters, lightbox controls (`Esc` to close), and mobile responsiveness.
4. In your local clone of `victor-wanga-geospatial-portfolio`, back up your existing `index.html`, then copy the redesigned files into the repository root (preserving `assets/maps/`).
5. Commit and push manually from your authenticated Git terminal:
   ```bash
   git add .
   git commit -m "Redesign portfolio as multi-page cartographic atlas"
   git push origin main
   ```
6. Confirm GitHub Pages builds cleanly under the repository **Actions** tab.
