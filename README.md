# TinyLink Backend

This is the backend for **TinyLink**, a URL shortener application.  
It is built with **Node.js**, **Express**, and **PostgreSQL (Neon)**.

---

## Features

- Create short links with optional custom codes
- Redirect short links (`/:code`) with click tracking
- View statistics for a link (`/api/links/:code`)
- Delete links
- Health check endpoint (`/healthz`)

---

## Tech Stack

- Node.js
- Express.js
- PostgreSQL (Neon)
- dotenv
- CORS

---

## Folder Structure

server/
├── src/
│ ├── index.js # Entry point
│ ├── db.js # Database connection
│ ├── routes/
│ │ ├── links.js # API routes for links
│ │ └── redirect.js # Redirect route
│ └── utils/
│ └── validateUrl.js
├── package.json
└── .env



---

## Getting Started

### 1. Clone the repo

```bash
git clone <your-repo-url>
cd server

2. Install dependencies
npm install

3. Setup Environment Variables
Create a .env file:

DATABASE_URL="your_neon_postgres_connection_string"
PORT=3001



Initialize Database

Connect to your Neon Postgres and run:

CREATE TABLE links (
  code VARCHAR(8) PRIMARY KEY,
  url TEXT NOT NULL,
  total_clicks INTEGER DEFAULT 0,
  last_clicked TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT NOW()
);


Start the Server

Development (with nodemon):

npm run dev


Production:

npm start


Server runs on http://localhost:3001.
