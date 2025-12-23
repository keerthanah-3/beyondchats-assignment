# Backend – Laravel API

## Overview

This folder contains the Laravel backend for the BeyondChats assignment.
It provides REST APIs for managing blog articles and serves as the core
data layer of the system.

---

## Tech Stack

- Laravel 12
- PHP 8.2+
- SQLite
- REST APIs

---

## Setup Instructions

### Prerequisites

- PHP 8.2+
- Composer

### Installation

composer install  
php artisan key:generate  

Create SQLite database file:

type nul > database/database.sqlite  

Run migrations:

php artisan migrate  

Start the server:

php artisan serve  

Backend URL:

http://127.0.0.1:8000

---

## Database

The backend uses a single `articles` table with the following fields:

- id
- title
- content
- source_url
- created_at
- updated_at

SQLite was chosen for simplicity and ease of local development.

---

## API Endpoints

### Get all articles

GET /api/articles

### Create a new article

POST /api/articles

Request body example:

{
  "title": "Sample Article",
  "content": "Article content goes here",
  "source_url": "https://example.com"
}

---

## Initial Data Seeding

The oldest BeyondChats blog articles were manually seeded into the database
using the API. This avoids unreliable scraping and ensures clean initial data.

---

## Notes

- File-based cache and sessions are used
- No authentication is implemented (not required for assignment)
- Default Laravel error handling is used

---

## Summary

This backend provides a clean and extensible API layer that supports current
requirements and future enhancements such as automated updates and
AI-driven content rewriting.
