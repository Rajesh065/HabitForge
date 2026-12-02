# HabitForge AI - Developer Guide

## Introduction
HabitForge AI is a browser-based habit tracking application.

## Requirements
- Modern web browser
- Git
- Python for local development server

## Start the Application
Run this command from the project root:

    python -m http.server 8000

Open http://localhost:8000.

## Main Project Files
- index.html: Main dashboard
- pages/habits.html: Habit management
- pages/journal.html: Journal
- pages/insights.html: AI insights
- pages/progress.html: Progress tracking
- pages/settings.html: Application settings
- css/styles.css: Application styling
- js/app.js: Shared application logic
- js/data.js: Application data
- js/dashboard.js: Dashboard functionality
- js/utils.js: Shared utilities

## Development Guidelines
1. Create a separate feature branch.
2. Make focused changes.
3. Test affected pages in a browser.
4. Commit changes with descriptive messages.
5. Create a pull request targeting main.
