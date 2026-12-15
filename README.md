# Momentum

Momentum is a small, responsive to-do app built with React and Vite. Create an account, sign in, and keep a personal task list with filters, completion tracking, editing, and deletion.

## Run locally

- npm install
- npm run dev

Use npm run build to create a production bundle, npm run preview to serve it locally, and npm run lint to run ESLint.

## Routes

- /signup creates an account.
- /signin signs in.
- /dashboard is the protected task dashboard. / sends each visitor to the appropriate page.

## Data and authentication

src/services/authService.js and src/services/todoService.js contain the storage logic. The current demo stores accounts, a session, and todos in browser localStorage; todos are scoped by user. Passwords are salted and hashed with Web Crypto SHA-256, but this client-side demo is not suitable for production authentication. Replace the service implementations with calls to a trusted backend before using real accounts. The React contexts and screens depend on the service interface rather than accessing storage themselves.
