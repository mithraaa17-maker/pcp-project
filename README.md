# Delegation-Based Approval Management System

## Project Overview
This is a full-stack web application for managing approval requests with delegation functionality. Users can register, login, submit requests, and managers can delegate approval authority to other users.

## Tech Stack
- **Backend**: Node.js, Express, MongoDB, JWT
- **Frontend**: React, Vite
- **Database**: MongoDB

## User Roles and Permissions
- **REQUESTER**: Register, login, create approval requests, view own request status
- **MANAGER**: Register, login, approve/reject requests, delegate approval authority
- **DELEGATE**: Register, login, approve/reject delegated requests

## API Endpoints
### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info

### Requests
- `POST /api/requests` - Create a new request (REQUESTER)
- `GET /api/requests` - Get requests (own for REQUESTER, pending for MANAGER/DELEGATE)
- `PUT /api/requests/:id` - Approve/Reject request (MANAGER/DELEGATE)

### Delegations
- `POST /api/delegations` - Create delegation (MANAGER)
- `GET /api/delegations` - Get delegations (MANAGER)
- `PUT /api/delegations/:id` - Update delegation (MANAGER)

## Database Schema
### User
- username: String (unique)
- email: String (unique)
- password: String (hashed)
- role: String (enum: REQUESTER, MANAGER, DELEGATE)

### Request
- requester: ObjectId (ref: User)
- title: String
- description: String
- status: String (enum: pending, approved, rejected)
- approvedBy: ObjectId (ref: User)

### Delegation
- manager: ObjectId (ref: User)
- delegate: ObjectId (ref: User)
- isActive: Boolean
- startDate: Date
- endDate: Date (optional)

## Setup Instructions
1. Install MongoDB locally or use a cloud service.
2. Update `.env` in backend with your MongoDB URI and JWT secret.
3. Run `npm install` in both backend and frontend directories.
4. Start backend: `npm run dev` in backend folder.
5. Start frontend: `npm run dev` in frontend folder.
6. Access the app at http://localhost:5173

## Live Deployment Links
- Frontend: [Deployed Frontend Link]
- Backend: [Deployed Backend Link]

> Update the links above with actual deployment URLs after Vercel deployment.

## Vercel Deployment
This project can be deployed as two separate Vercel projects:
1. **Backend** → deploy the `backend/` folder as a Node Serverless project.
2. **Frontend** → deploy the `frontend/` folder as a static React app.

### Backend Environment Variables
Configure these in Vercel for the backend project:
- `MONGO_URI` = your MongoDB connection string
- `JWT_SECRET` = your JWT signing secret

### Frontend Environment Variables
Configure this in Vercel for the frontend project:
- `VITE_API_URL` = `https://<your-backend-deployment-url>.vercel.app/api`

### Backend Vercel Setup
1. In Vercel, select **New Project**.
2. Import the GitHub repository and set the root directory to `backend`.
3. Set the framework preset to **Other** if prompted.
4. Add the backend env vars above in **Settings > Environment Variables**.
5. Deploy.

### Frontend Vercel Setup
1. In Vercel, select **New Project**.
2. Import the same GitHub repository and set the root directory to `frontend`.
3. Ensure the build command is `npm run build` and the output directory is `dist`.
4. Add `VITE_API_URL` in **Settings > Environment Variables**.
5. Deploy.

### Local Development
- Backend: `cd backend && npm install && npm run dev`
- Frontend: `cd frontend && npm install && npm run dev`

### Important Notes
- Local `.env` files are ignored by git.
- The frontend uses `VITE_API_URL` on Vercel and `/api` locally.
- The backend is configured to work with Vercel's Node builder.
