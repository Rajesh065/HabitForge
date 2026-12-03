# User-Generated Content Rendering Security Checks

## Purpose
Check how user-controlled values are displayed in the interface.

## Scenarios
- Use a habit name containing HTML-like characters.
- Use a journal entry containing HTML-like characters.
- Use a category containing quotation marks and angle brackets.
- Verify entered text is displayed as text rather than interpreted markup.
- Check the dashboard, habits page, and journal page.
- Perform this testing only with disposable sample data.

## Expected Result
User-provided content must not execute as markup or script. Report any unsafe rendering as a security defect.
