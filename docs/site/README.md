# OpenRedaction docs

Source for [openredaction.com/docs](https://openredaction.com/docs), built with Nextra as a static
export (`basePath: /docs`).

This directory is the source of truth for library documentation. The website repository fetches
it at a **pinned commit SHA** at build time, so published docs only change when that pin is bumped.

```bash
npm ci
```

```bash
npm run dev
```
