// Load environment variables from .env file
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const connectDB = require('./src/config/db');  // ← Import the database connection!

const bookRoutes = require('./src/routes/bookRoutes');

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Connect to MongoDB using the separate db.js file
console.log('Attempting to connect to MongoDB...');
connectDB();  // ← Call the database connection function!

// Use the routes
app.use('/api', bookRoutes);

// Home route (just to check if server is running)
app.get('/', (req, res) => {
  res.send('Welcome to Mugisha\'s Bookstore API!');
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Bookstore API is ready!');
});

// Handle MongoDB disconnection gracefully
process.on('SIGINT', async () => {
  try {
    await mongoose.connection.close();
    console.log('MongoDB connection closed through app termination');
    process.exit(0);
  } catch (err) {
    console.error('Error closing MongoDB connection:', err);
    process.exit(1);
  }
});