# Habit Data Lifecycle Regression Checks

## Purpose
Verify the lifecycle of habit records in the browser-based HabitForge application.

## Scenarios
- Confirm existing habits appear after a page refresh.
- Create a habit and verify its name, category, and icon.
- Confirm a newly created habit receives a unique identifier.
- Delete a habit and verify it no longer appears.
- Verify deleting a habit also removes its completion history.
- Confirm unrelated habits remain available after deletion.

## Expected Result
Habit records and their associated completion data remain consistent across supported operations.
