const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');
const validateMovie = require('../middleware/validateMovie');

// GET /api/movies & Query filters
router.get('/', movieController.getAllMovies);
 
// POST /api/movies - Use validation middleware
router.post('/', validateMovie, movieController.createMovie);

// GET /api/movies/:id
router.get('/:id', movieController.getMovieByID);

// PUT/PATCH /api/movies/:id - Use validation middleware
router.put('/:id', validateMovie, movieController.updateMovie);
router.patch('/:id', validateMovie, movieController.patchMovie);

// DELETE /api/movies/:id
router.delete('/:id', movieController.deleteMovie);

module.exports = router;