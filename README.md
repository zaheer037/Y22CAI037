    Full-stack submission (LoggingMiddleware, Backend, Frontend)


    Steps:
1. Replace TOKEN in BackendAssignment/.env with your access_token from /auth.
2. Replace VITE_TOKEN in FrontendAssignment/.env with the same access_token.
3. Start MongoDB (local) or update MONGO_URI.
4. Install & run backend:
   cd BackendAssignment
   npm install
   npm start
5. Install & run frontend in separate terminal:
   cd FrontendAssignment
   npm install
   npm start
6. Frontend will run at http://localhost:3000 and will call backend on http://localhost:5000
