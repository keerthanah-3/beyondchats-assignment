# Node Updater – Article Enhancement Script

## Overview

This folder contains a simple Node.js script used in Phase 2 of the BeyondChats assignment.

The purpose of this script is to simulate an article update pipeline where the latest article is fetched from the backend, enhanced using AI-like logic, and published back to the system.

The focus here is on workflow design and integration, not on heavy scraping or production-grade automation.

---

## What This Script Does

1. Fetches all articles from the Laravel backend API  
2. Selects the latest article  
3. Applies a simulated LLM-based content enhancement  
4. Publishes the updated article back to the backend  

This demonstrates how an AI-powered update flow would work in practice.

---

## Tech Stack

- Node.js
- Axios
- REST APIs

---

## File Structure

node-updater/
- index.js
- package.json
- package-lock.json
- README.md

---

## Setup Instructions

### Prerequisites

- Node.js (v18+ recommended)
- Laravel backend running locally

---

### Install Dependencies

```bash
npm install
```

---

### Run the Script

Ensure the backend is running:

```bash
php artisan serve
```

Then run the updater:

```bash
npm start
```

---

## Expected Output

```
Latest article found: <article title>
Updated article successfully published.
```

A new article with "(Updated)" in the title will be visible when calling:

```
GET /api/articles
```

---

## Design Decisions

- Google Search scraping was intentionally skipped due to instability and time constraints
- LLM behavior is simulated for clarity and determinism
- The script is structured to allow easy integration of a real LLM API later

---

## Notes

- The script creates a new updated article instead of modifying the original
- Error handling is kept minimal for readability
- Authentication was not required for this assignment

---

## Summary

This script demonstrates a clean and extensible approach to building an article update pipeline, focusing on integration, clarity, and thoughtful trade-offs.
