# BeyondChats – Technical Assignment

## Overview

This repository contains my solution for the BeyondChats technical assignment.
The project demonstrates a simple, clean end-to-end system for managing blog
articles and preparing them for AI-based updates.

The focus of this implementation is on:
- Clear architecture
- Practical decision-making
- Working APIs
- Readable and maintainable code

Rather than over-engineering, the system prioritizes correctness and clarity.

---

## Repository Structure

BEYONDCHATS_ASSIGNMENT_25/
- backend/            Laravel backend (REST API)
- frontend-react/     React frontend (article display)
- node-updater/       Node.js script for article updates
- README.md           This file

---

## What This Project Does

1. Stores blog articles in a database
2. Exposes REST APIs to create and fetch articles
3. Prepares a pipeline for updating articles using an LLM
4. Displays articles on a frontend (React)

---

## Tech Stack

- Backend: Laravel 12 (PHP)
- Database: SQLite
- Frontend: React
- API Style: REST
- Scripting: Node.js

---

## High-Level Data Flow

Manual Input / Node Script  
→ Laravel API  
→ SQLite Database  
→ React Frontend

---

## Setup Order (Recommended)

1. Start the backend (Laravel)
2. Verify API endpoints
3. Run the Node updater script (optional / partial)
4. Start the frontend

Each module contains its own README with detailed setup instructions.

---

## Design Decisions

- SQLite was chosen for a lightweight local setup
- File-based cache and sessions avoid unnecessary database tables
- Oldest articles were manually seeded for reliability
- Complex scraping steps were intentionally simplified

---

## Notes

This project is intentionally scoped to demonstrate system design,
trade-offs, and implementation clarity rather than production readiness.

---

## Conclusion

This repository reflects a clean and modular approach to building a small
content management pipeline with clear reasoning behind each technical choice.
