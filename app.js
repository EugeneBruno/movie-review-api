const express = require('express');
const app = express();
const movieRoutes = require('./routes/movieRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

// Global Middleware
app.use(express.json()); // Body parser middleware
app.use(logger); // Logging middleware 

// Routes
// Movie Routes
app.use('/api/movies', movieRoutes);

// Nested Review Routes: /api/movies/:movieId/reviews
app.use('/api/movies/:movieId/reviews', reviewRoutes); 
// Top-Level Review Routes are handled in reviewRoutes.js
app.use('/api/reviews', reviewRoutes);

// 404 Handler for unknown routes 
app.use((req, res, next) => {
    res.status(404).json({ message: "Route not found" });
});

// Centralized Error Handler (must be the last middleware) 
app.use(errorHandler);

module.exports = app;