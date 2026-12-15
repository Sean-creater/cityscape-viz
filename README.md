# CityscapeVIZ

CityscapeVIZ is an interactive visualization platform accompanying the
study *[paper title / citation to be added]*. It lets you explore
street-view-derived cityscape features for 80 cities across 10 GLOBE
cultural groups, built from a corpus of 1,007,406 street-view images.

**Live demo:** https://cityscapeviz.com

## What's in the platform

- **Embedding Overview** -- a 2D projection (UMAP) of 30,000 sampled
  street-view images, colored by city or cultural group, showing how
  cityscapes cluster (or don't) across cultures.
- **Network Overview / Geographic Network** -- city-to-city similarity
  networks, with an adjustable similarity threshold, shown either as an
  abstract graph or overlaid on a world map.
- **Cityscape Features** -- per-city distributions for six visual
  attributes: street scale, greenery, building color, facade material,
  architectural style, and urban signage.

## Running it locally

This is a static site: all data is pre-exported to JSON files under
`public/api-data/` (see `data_prep/` and `backend/` in the parent
directory for how that data was generated from the underlying analysis
pipeline). No backend server is required to run or deploy it.

```bash
npm install
npm run dev       # local development server
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Deployment

This app is deployed to GitHub Pages via the included GitHub Actions
workflow (`.github/workflows/deploy.yml`): every push to `main` rebuilds
the site and publishes `dist/` automatically. The custom domain is
configured in `public/CNAME`.

## Tech stack

Vue 3 + Vite + TypeScript + Pinia, with D3.js and Leaflet for the
visualizations.

## License

MIT (see `LICENSE`).
