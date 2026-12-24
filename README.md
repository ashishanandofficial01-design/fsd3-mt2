# Campus Event Registration System

FSD MT2 Practical Examination

**Name:** Ashish Anand
**Roll Number:** 2500320100322

## Live Deployment

| Service | Link | 

## Frontend https://fsd3-mt2-2ygd.onrender.com/
## Backend  https://campus-event-6i0i.onrender.com/

## Tech Stack
React (Vite), Node.js, Express.js, MongoDB, Mongoose

## Features
- Add, view, search and delete events
- Filter events by category and sort by date or title
- Register students for events and view registrations
- Search and filter registered students
- Dashboard with totals, events by category and upcoming events
- Validation: all fields required, no duplicate registration, event must exist, event capacity limit

## Run Locally
Needs Node.js 18 or newer and MongoDB (local or Atlas).

Backend:

    cd backend
    npm install
    # copy .env.example to .env and set MONGO_URI
    npm start

Frontend (second terminal):

    cd frontend
    npm install
    # copy .env.example to .env
    npm run dev

Open http://localhost:5173

## API
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/events | Add event |
| GET | /api/events | Get all events |
| DELETE | /api/events/:id | Delete event |
| POST | /api/registrations | Register student |
| GET | /api/registrations | Get all registrations |