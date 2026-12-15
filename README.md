# Notes & Tasks Hub

A single-page React application for managing tasks and notes with client-side routing, URL-synced task filtering, `localStorage` persistence, and a light/dark theme switcher.

## Features

- **Dashboard (`/`)**: Summary cards showing total tasks, completed tasks, and total notes with quick links to each section.
- **Tasks (`/tasks`)**:
  - Controlled task creation form with categories (`Work`, `Personal`, `Shopping`) and automatic input refocus.
  - Toggle completion and delete tasks using immutable state updates.
  - Shareable URL query parameter filtering (`All`, `Active`, `Completed`, `Work`, `Personal`, `Shopping`) via `?filter=...`, memoized with `useMemo`.
  - Live active-task counter.
- **Notes (`/notes`, `/notes/new`, `/notes/:id`, `/notes/:id/edit`)**:
  - Browse notes with title and content previews.
  - Create, view, edit, and delete notes using dynamic routes (`useParams`) and programmatic navigation (`useNavigate`).
- **Settings (`/settings`)**: Light/dark theme toggle powered by React Context (`ThemeContext`) and persisted in `localStorage`.
- **Navigation & Error Handling**: Persistent header navigation with active link highlighting (`NavLink`), `/home` redirect to `/`, and a `404` page for unknown routes.

## Tech Stack

- React 19
- React Router DOM v7
- Vite 8
- Oxlint

## Project Structure

```text
src/
├── components/
│   ├── Card.jsx
│   ├── Layout.jsx
│   ├── TaskForm.jsx
│   └── TaskItem.jsx
├── context/
│   └── ThemeContext.jsx
├── hooks/
│   └── useLocalStorage.js
├── pages/
│   ├── Dashboard.jsx
│   ├── EditNote.jsx
│   ├── NewNote.jsx
│   ├── NoteDetail.jsx
│   ├── NotesList.jsx
│   ├── NotFound.jsx
│   ├── Settings.jsx
│   └── Tasks.jsx
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

## Getting Started

1. Navigate to the project directory:
   ```bash
   cd notes-tasks-hub
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   Open the local URL printed in your terminal (typically `http://localhost:5173`).

## Available Scripts

- `npm run dev` — Start the Vite development server with hot module replacement.
- `npm run build` — Build the production bundle into `dist/`.
- `npm run preview` — Preview the production build locally.
- `npm run lint` — Run `oxlint` across the codebase.
