const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Connect to MongoDB using the URL from .env
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    
    console.log('MongoDB connected successfully.');
    console.log(`Database name: ${conn.connection.name}`);
    console.log(`Host: ${conn.connection.host}`);
    
    return conn;
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    console.log('Make sure MongoDB is running.');
    
    // Exit the process if connection fails
    process.exit(1);
  }
};

module.exports = connectDB;