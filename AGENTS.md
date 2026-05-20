# AGENTS.md

## Project Overview

Monorepo for a todolist application with a client-server architecture.

## Directory Structure

- `client/` — Frontend application code (TypeScript + Web Components)
- `server/` — Backend application code (Go)
- `docs/` — Project documentation

## Tech Stack

| Layer    | Choice                            |
| -------- | --------------------------------- |
| Backend  | Go (stdlib `net/http`)            |
| Database | SQLite (`modernc.org/sqlite`)     |
| Frontend | TypeScript + Web Components       |
| Styles   | CSS Variables (light/dark themes) |

## Commands

### Frontend

```bash
cd client
npm install        # Install TypeScript
npm run build      # Compile TypeScript to dist/
npm run watch      # Watch mode for development
```

### Backend

```bash
cd server
go build -o todolist.exe .   # Build
.\todolist.exe               # Run (serves on :8080)
```

### One-liner (build & run)

```bash
cd client && npm run build && cd ..\server && go run .
```

## Architecture Notes

### Frontend Components

- `todo-app` — Root component, composes all child components
- `theme-toggle` — Dark/light mode toggle button
- `todo-form` — Input form to create new todos
- `todo-filter` — Filter bar (all/active/completed)
- `todo-list` — Renders todo items, subscribes to store
- `todo-item` — Single todo row (checkbox, edit, delete)

Components communicate via:

- **Store (pub/sub)**: `store.ts` maintains state, components subscribe for updates
- **Custom Events**: Child components dispatch events (`todo-toggle`, `todo-delete`, `todo-update`) handled by parent via delegation

### Theme System

- CSS variables defined in `theme.css` for light and dark palettes
- `[data-theme="dark"]` selector on `<html>` switches variables
- Preference persisted to `localStorage`

### API Endpoints

| Method | Path                     | Description      |
| ------ | ------------------------ | ---------------- |
| GET    | `/api/todos`             | List all todos   |
| POST   | `/api/todos`             | Create a todo    |
| PUT    | `/api/todos/{id}`        | Update title     |
| DELETE | `/api/todos/{id}`        | Delete a todo    |
| PATCH  | `/api/todos/{id}/toggle` | Toggle completed |
