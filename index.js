// index.js

// 1. Import required packages
const express = require('express');
const mongoose = require('mongoose');
const postRoutes = require('./routes/postRoutes'); // Import your routes

// 2. Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000; // Use port 3000

// !!! IMPORTANT !!!
// Replace this with your actual MongoDB connection string
// Get this from your MongoDB Atlas dashboard
const MONGO_URI = "mongodb+srv://dhanushkrishnar2003_db_user:j4CdRTzs9syMYYKw@cluster00.ucq1dow.mongodb.net/myFirstDatabase?retryWrites=true&w=majority";


// 3. Middleware
// This allows your app to understand JSON data sent in request bodies
app.use(express.json());

// 4. Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("Successfully connected to MongoDB!");
    
    // 6. Start the server ONLY after a successful DB connection
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB", err);
  });

// 5. Use the API routes
// This tells Express to use the routes defined in 'postRoutes.js'
app.use('/', postRoutes);