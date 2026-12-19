<<<<<<< HEAD
# Frame — Virtualized Photo Browser

A responsive photo browser built with React, TypeScript, and Vite. This project demonstrates a maintainable component structure, a lightweight windowing/virtualization hook, photo search, a modal photo viewer, and keyboard navigation.

## Features

- Responsive photo gallery layout
- Virtualized photo rendering with overscan
- Search by photo title, category, or photographer
- Full-screen photo viewer
- Previous/next controls and keyboard navigation
- Escape closes the viewer; left/right arrows change photos
- TypeScript types for photo data and component props
- ESLint and Prettier configuration

## Tech stack

- React 18
- TypeScript
- Vite
- ESLint
- Prettier

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available scripts

```bash
npm run dev          # Start development server
npm run build        # Type-check and build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run format       # Format project files
npm run format:check # Check formatting
```

## Project structure

```text
src/
├── components/       # Reusable UI components
├── features/photos/  # Photo collection data
├── hooks/            # Virtualization and keyboard hooks
├── types/            # Shared TypeScript types
├── utils/            # Small reusable helpers
├── App.tsx           # Main page composition and state
├── main.tsx          # React entry point
└── styles.css        # Global styles
```

## Notes

The sample gallery uses remote Unsplash image URLs, so an internet connection is required to load the photos. The virtualization hook calculates the visible range and renders only that range plus a small overscan buffer. For a production gallery with thousands of items, consider a measured row-height strategy and a dedicated virtualization library such as `@tanstack/react-virtual`.

## Submission

Suggested commit:

```bash
git add .
git commit -m "refactor: improve photo browser code structure"
git push
```

Share the repository link in `lf-task-submission` with `#evn-lf26-web-dev10`.
=======
# Virtualized-Photo-Browser
>>>>>>> b75f658a3bf077112eb6b47ae8230ba1d6be1a60
