// Imports
const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./router'); // Import the router

// Create Express app
const app = express();
app.use(express.json());

// Constants
const mongoURI = 'mongodb://localhost:27017/productsdb';
const PORT = 3000;

// Connect to MongoDB
mongoose.connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(()=> console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDb connection error:', err));

// Use product routes

app.use('/', productRoutes);

// Error-handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal Server Error', details: err.message });
});

// Fire up the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});