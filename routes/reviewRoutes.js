const express = require('express');
const router = express.Router({ mergeParams: true }); // Important for nested routes
const reviewController = require('../controllers/reviewController');
const validateReview = require('../middleware/validateReview');

// Nested Route: GET /api/movies/:movieId/reviews
// Nested Route: POST /api/movies/:movieId/reviews - Use validation middleware
router.route('/')
    .get(reviewController.getReviewsForMovie)
    .post(validateReview, reviewController.createReview);

// Top-Level Route: GET /api/reviews/:id
router.get('/:id', reviewController.getReviewById);

// Top-Level Route: DELETE /api/reviews/:id
router.delete('/:id', reviewController.deleteReview);

module.exports = router;