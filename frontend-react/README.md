# Frontend – React Article Viewer

## Overview

This folder contains the React frontend for the BeyondChats assignment.

The purpose of this frontend is to display articles stored in the backend in a clean and readable format.
It focuses on simplicity, clarity, and correct API integration rather than visual complexity.

---

## What This Frontend Does

- Fetches articles from the Laravel backend API
- Displays articles in a simple card-based layout
- Shows article title, content, and source link
- Updates automatically when new articles are added

This frontend is intentionally minimal and easy to understand.

---

## Tech Stack

- React
- Vite
- JavaScript
- Fetch API

---

## Project Structure

frontend-react/
- src/
- public/
- index.html
- package.json
- vite.config.js
- README.md

---

## Setup Instructions

### Prerequisites

- Node.js (v18+ recommended)
- Backend server running locally

---

### Install Dependencies

```bash
npm install
```

---

### Run the Frontend

Make sure the backend is running at:

http://127.0.0.1:8000

Then start the frontend:

```bash
npm run dev
```

Vite will provide a local URL, typically:

http://localhost:5173

Open this URL in your browser to view the application.

---

## API Used

The frontend fetches data from:

GET http://127.0.0.1:8000/api/articles

No authentication is required.

---

## Design Decisions

- Simple layout for readability
- No external UI libraries
- Minimal styling focused on content
- Source links shown as references

---

## Notes

- Some source links may be placeholders due to manual data seeding
- Error handling is intentionally simple
- Backend must be running for the frontend to work

---

## Summary

This React frontend provides a straightforward way to view articles managed by the backend.
It demonstrates clean API integration and practical UI design suitable for this assignment.
