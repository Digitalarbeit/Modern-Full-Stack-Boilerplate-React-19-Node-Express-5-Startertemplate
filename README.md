# Modern Full-Stack Boilerplate: React 19 + Node/Express 5 Startertemplate

**05.11.2025**

A production-ready full-stack boilerplate featuring:

- **Frontend**: React 19 with Tailwind CSS 4
- **Backend**: Node.js 18+ with Express 5
- **Configuration**: Environment-based using .env files

# Project for different routes please check the branch "multiple-routes"

In the branch "multiple-routes" you can find a version of this boilerplate that supports multiple routes in the backend and frontend.

## Project Structure

```
.
project-root/
│
├── server/                 # Backend (Node + Express)
│   ├── server.js           # Express server entry point
│   ├── package.json        # Node dependencies and scripts
│   ├── .env                # Environment variables (gitignored)
│
└── client/                 # Frontend (React + Tailwind CSS)
    ├── public/             # Vite React project
    ├── src/
    │   ├── components/     # Future React Components
    │   ├── App.jsx
    │   ├── input.css       # Tailwind Input File
    │   ├── main.jsx
    │   └── output.css      # Generated Tailwind Output File
    ├── index.html          # React HTML Template
    ├── package.json        # React dependencies and scripts
    └── vite.config.js      # Vite Configuration

```

## Getting Started

1. Change into the server folder and install dependencies:

   ```bash
   cd server
   npm install
   ```

2. Create a .env file in the server folder based on the .env.example template and set your environment variables:

   ```env
   PORT=8000
   ```

3. Start Backend Server (in development mode with nodemon):

   ```bash
   npm run dev
   ```

   Optionally, you can start the server in production mode:

   ```bash
   npm start
   ```

4. Open a new terminal, change into the client folder and install dependencies:

   ```bash
   cd client
   npm install
   ```

5. Start Frontend Development Server:

   ```bash
   npm run dev
   ```

   Optionally, you can build the React app for production:

   ```bash
   npm run build
   ```

6. Open another Terminal and run the Tailwind CSS build process to generate the ouptput CSS file and keep it updated during development:

   ```bash
   npm run build:css
   ```

7. Open your browser and navigate to `http://localhost:5173` to see the React app in action!

## Notes

- CORS is enabled in backend via cors() to allow local development accesses.
- Never commit .env to Git (add to .gitignore).
- Axios is pre-installed for making HTTP requests from React to the backend.
