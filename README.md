# Virtualized Photo Browser

A modern, responsive photo browsing application built with **React, TypeScript, and Vite**. This project focuses on improving code maintainability, component reusability, and performance through a virtualized photo gallery.

## Features

- **Virtualized Photo Grid** – Renders visible photo items to improve browsing performance.
- **Search Photos** – Search photos using their titles.
- **Photo Viewer** – View selected photos in a larger modal.
- **Keyboard Navigation** – Navigate between photos using arrow keys and close the viewer with Escape.
- **Responsive Design** – Adapts the layout to different screen sizes.
- **Reusable Components** – Organized components for easier maintenance.
- **TypeScript** – Provides type safety and better code organization.

## Tech Stack

- React
- TypeScript
- Vite
- CSS3
- Unsplash Images

## Project Structure

```text
virtualized-photo-browser/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── PhotoCard.tsx
│   │   ├── PhotoGrid.tsx
│   │   └── PhotoViewer.tsx
│   ├── features/
│   │   └── photos/
│   │       └── photoData.ts
│   ├── hooks/
│   │   ├── useKeyboardNavigation.ts
│   │   └── useVirtualization.ts
│   ├── types/
│   │   └── photo.ts
│   ├── utils/
│   │   └── photoUtils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/thoufeekt361/Virtualized-Photo-Browser.git
```

### 2. Navigate to the project directory

```bash
cd Virtualized-Photo-Browser
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the production application |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs ESLint checks |

## Learning Outcomes

- Understanding React component-based architecture.
- Improving code readability and maintainability.
- Working with TypeScript interfaces and types.
- Implementing custom React hooks.
- Understanding list virtualization concepts.
- Managing keyboard events and component state.
- Building responsive user interfaces.

## Challenge

**μLearn Foundation LF 2026**

**Challenge:** From Messy to Maintainable – Refactor: Virtualized Photo Browser

**Category:** Web Development

## Author

**Thoufeek T**

GitHub: [@thoufeekt361](https://github.com/thoufeekt361)

---

⭐ If you find this project useful, consider giving it a star!
