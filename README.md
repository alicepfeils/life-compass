# Life Compass

A project for life tracking and management.

## Project Structure
- **/frontend**: React + Vite application.
- **/backend**: FastAPI application.

## Prerequisites
- Node.js (v18+)
- Python (v3.10+)

## Initial Setup

### 1. Environment Variables
Copy the root `.env.example` into `frontend/.env` and `backend/.env` and fill in the necessary values.

### 2. Backend Setup
1. `cd backend`
2. `python -m venv .venv`
3. Activate the environment:
   - Windows: `.venv\Scripts\activate`
   - Mac/Linux: `source .venv/bin/activate`
4. `pip install -r requirements.txt`
5. `python app/main.py` (or use `uvicorn app.main:app --reload`)

### 3. Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## Technologies
- **Frontend**: React, TailwindCSS, Vite
- **Backend**: FastAPI, Firestore
- **Deployment**: Firebase
