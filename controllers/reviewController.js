let reviews = require('../data/reviews'); 
const movies = require('../data/movies');

const generateId = require('../utils/generateId');

const getReviewsForMovie = (req, res) => {
    const movieId = parseInt(req.params.movieId);
    const movieExists = movies.some(m => m.id === movieId);

    if (!movieExists) {
        return res.status(404).json({ message: "Movie does not exist. Cannot retrieve reviews." });
    }

    const movieReviews = reviews.filter(r => r.movieId === movieId);
    
    res.json(movieReviews);
};

const getReviewById = (req, res) => {
    const id = parseInt(req.params.id);
    const review = reviews.find(r => r.id === id);

    if (review) {
        res.json(review);
    } else {
        res.status(404).json({ message: "Review not found" });
    }
};



const createReview = (req, res) => {
    const movieId = parseInt(req.params.movieId);
    const newReview = { 
        id: generateId(), 
        movieId: movieId, 
        ...req.body 
    };
    reviews.push(newReview);
    res.status(201).json(newReview);
};

const deleteReview = (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = reviews.length;
    
    reviews = reviews.filter(r => r.id !== id);

    if (reviews.length < initialLength) {
        res.status(204).send();
    } else {
        res.status(404).json({ message: "Review not found" });
    }
};

module.exports = {
    getReviewsForMovie,
    getReviewById,
    createReview,
    deleteReview
};