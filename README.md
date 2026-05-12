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

Note: Update the links above with actual deployment URLs.