# Implementation approach

## Backend
- Express routes are separated into task and authentication modules.
- Task data is kept in a process-local array to satisfy the in-memory storage requirement.
- Required title and description fields are validated; malformed input returns HTTP 400.
- Collection retrieval supports page/limit pagination, title/date sorting, completion filtering and text search.
- JWT bearer authentication protects create, update and delete operations. The demo login is deliberately hard-coded because no database/user store was requested.
- Central error handling and not-found handling return consistent JSON responses.

## Frontend
- Semantic HTML landmarks and form labels support accessibility.
- CSS Grid/Flexbox and responsive breakpoints adapt the layout to smaller screens.
- Native details/summary provides keyboard-operable FAQ disclosure.
- Contact inputs use built-in browser validation.
- No external image assets are required; decorative artwork is CSS-generated to keep the page lightweight.

## Trade-offs and next steps
- In-memory tasks and demo credentials are suitable only for the assignment, not production.
- For pixel-perfect delivery, compare against the actual Figma file. The supplied assignment document contains a placeholder link, so the provided PDF visual reference was used instead.
- A production contact form needs a server endpoint and secure delivery/storage.
