# Musanze Backend Setup Guide

## Prerequisites
- Node.js installed (v14 or higher)
- MySQL installed and running
- XAMPP or WAMP (optional, for MySQL management)

## Setup Instructions

### Step 1: Set Up MySQL Database

1. Open MySQL (via XAMPP, WAMP, or command line)
2. Create the database by running:
   ```sql
   CREATE DATABASE musanze_db;
   ```
3. The tables will be created automatically when the server starts

Or use the provided SQL file:
```bash
mysql -u root -p < database.sql
```

### Step 2: Configure Database Connection

Edit `server/server.js` and update the MySQL connection settings:

```javascript
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',        // Your MySQL username
    password: '',        // Your MySQL password
    database: 'musanze_db'
});
```

### Step 3: Install Dependencies

```bash
cd server
npm install
```

### Step 4: Start the Server

```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### Register User
- **URL:** `POST /api/register`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "status": "success",
    "message": "Registration successful!",
    "userId": 1
  }
  ```

### Login User
- **URL:** `POST /api/login`
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "status": "success",
    "message": "Login successful!",
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
  ```

### Get All Users (Admin)
- **URL:** `GET /api/users`
- **Response:**
  ```json
  {
    "status": "success",
    "users": [...]
  }
  ```

## Running Both Frontend and Backend

1. Start MySQL
2. Start the backend:
   ```bash
   cd server
   npm start
   ```
3. Start the frontend (in a new terminal):
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173` and communicate with the backend on `http://localhost:3000`.
