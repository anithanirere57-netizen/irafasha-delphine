const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MySQL Database Connection Configuration
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '', // Change this to your MySQL password
    database: 'musanze_db'
};

let db;

// Function to connect to database
function connectToDatabase() {
    db = mysql.createConnection(dbConfig);
    db.connect((err) => {
        if (err) {
            console.error('Error connecting to MySQL:', err.message);
            // Try to connect without database first, then create it
            const dbNoDB = mysql.createConnection({
                host: 'localhost',
                user: 'root',
                password: ''
            });
            dbNoDB.connect((err2) => {
                if (err2) {
                    console.error('Could not connect to MySQL at all:', err2.message);
                    return;
                }
                console.log('Connected to MySQL without database');
                dbNoDB.query('CREATE DATABASE IF NOT EXISTS musanze_db', (err3) => {
                    if (err3) {
                        console.error('Error creating database:', err3.message);
                        return;
                    }
                    console.log('Database musanze_db created or already exists');
                    dbNoDB.end();
                    
                    // Create new connection to the database
                    connectToDatabase();
                });
            });
            return;
        }
        console.log('Connected to MySQL database: musanze_db');
        createTables();
    });
}

// Start connection process
connectToDatabase();

// Create tables function
function createTables() {
    const createUsersTable = `
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
    `;

    db.query(createUsersTable, (err, results) => {
        if (err) {
            console.error('Error creating users table:', err.message);
        } else {
            console.log('Users table ready');
        }
    });
}

// ================== ROUTES ==================

// Register Endpoint
app.post('/api/register', async (req, res) => {
    const { name, email, password } = req.body;

    // Validate input
    if (!name || !email || !password) {
        return res.status(400).json({ 
            status: 'error', 
            message: 'All fields are required' 
        });
    }

    try {
        // Check if email already exists
        const checkQuery = 'SELECT id FROM users WHERE email = ?';
        db.query(checkQuery, [email], async (err, results) => {
            if (err) {
                console.error('Database error:', err.message);
                return res.status(500).json({ 
                    status: 'error', 
                    message: 'Database error' 
                });
            }

            if (results.length > 0) {
                return res.status(400).json({ 
                    status: 'error', 
                    message: 'Email already registered' 
                });
            }

            // Hash password
            const hashedPassword = await bcrypt.hash(password, 10);

            // Insert new user
            const insertQuery = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
            db.query(insertQuery, [name, email, hashedPassword], (err, results) => {
                if (err) {
                    console.error('Insert error:', err.message);
                    return res.status(500).json({ 
                        status: 'error', 
                        message: 'Error registering user' 
                    });
                }

                res.status(201).json({ 
                    status: 'success', 
                    message: 'Registration successful!',
                    userId: results.insertId
                });
            });
        });
    } catch (error) {
        console.error('Server error:', error);
        res.status(500).json({ 
            status: 'error', 
            message: 'Server error' 
        });
    }
});

// Login Endpoint
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
        return res.status(400).json({ 
            status: 'error', 
            message: 'Email and password are required' 
        });
    }

    // Find user by email
    const query = 'SELECT * FROM users WHERE email = ?';
    db.query(query, [email], async (err, results) => {
        if (err) {
            console.error('Login database error:', err.message);
            return res.status(500).json({ 
                status: 'error', 
                message: 'Database error' 
            });
        }

        if (results.length === 0) {
            return res.status(401).json({ 
                status: 'error', 
                message: 'Invalid email or password' 
            });
        }

        const user = results[0];

        // Compare passwords
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ 
                status: 'error', 
                message: 'Invalid email or password' 
            });
        }

        // Login successful (don't send password)
        res.json({ 
            status: 'success', 
            message: 'Login successful!',
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });
    });
});

// Get All Users (for testing/admin)
app.get('/api/users', (req, res) => {
    const query = 'SELECT id, name, email, created_at FROM users ORDER BY created_at DESC';
    db.query(query, (err, results) => {
        if (err) {
            console.error('Get users error:', err.message);
            return res.status(500).json({ 
                status: 'error', 
                message: 'Database error' 
            });
        }
        res.json({ 
            status: 'success', 
            users: results 
        });
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Register endpoint: http://localhost:${PORT}/api/register`);
    console.log(`Login endpoint: http://localhost:${PORT}/api/login`);
});
