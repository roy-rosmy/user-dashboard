### User Dashboard (Laravel + Inertia + React)

## Overview

This is a small full-stack application built using Laravel, Inertia.js, and React.
It follows a server-driven SPA approach where Laravel handles routing and data, while React renders the frontend through Inertia.

The application focuses on authentication, user profiles, and a basic post system with ownership-based authorization.

## Tech Stack
Laravel (Backend)
Inertia.js (Server-driven SPA layer)
React (Frontend)
Laravel Breeze (Authentication scaffolding)
SQLite (Database)
Tailwind CSS (basic styling)

### Setup Instructions

## Clone the repo
git clone https://github.com/roy-rosmy/user-dashboard.git

## Install dependencies
composer install
npm install

## Setup environment
cp .env
php artisan key:generate

## Run migrations
php artisan migrate

## Start servers
php artisan serve
npm run dev



## Time Spent

~4 hours


## Trade-offs & Decisions
Kept logic inside controllers instead of introducing a service layer
Used simple authorization checks instead of full role system
No pagination implemented to focus on core CRUD functionality
Minimal UI styling to prioritize backend logic and correctness
Used SQLite for simplicity instead of external database setup


## Future Improvements
Add pagination for posts listing
Improve UI/UX with better form feedback and flash messages
Add unit/feature tests for post ownership rules
Add profile avatar upload functionality


### Features

## Authentication
User registration and login via Laravel Breeze
Session-based authentication
Guest users redirected to login/register pages
Authenticated user shared globally via Inertia middleware

## User Profile
Update name and email
Change password securely
Server-side validation with error feedback displayed in UI

## Posts Module

Each post contains:

Title
Body
Author (user relationship)
Functionalities:
View all posts (sorted by latest first)
Create new posts
Edit only your own posts
Delete only your own posts
Authorization:

Implemented using ownership checks or Laravel Policy for access control.


## Architecture & Approach
Controllers return Inertia responses (no separate API layer)
React pages located in /resources/js/Pages
Data passed from Laravel → React via Inertia props
Authentication handled using Laravel session + Breeze scaffolding
Eloquent relationships used for User ↔ Post mapping
