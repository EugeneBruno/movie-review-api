const movies = require('../data/movies');

const validateReview = (req, res, next) => {
    const { reviewer, comment, stars } = req.body;
    const { movieId } = req.params;
    const errors = [];

    const movie = movies.find(m => m.id === parseInt(movieId));
    if (!movie) {
        errors.push(`Movie with ID ${movieId} does not exist.`);
    }

    if (!reviewer || typeof reviewer !== 'string') {
        errors.push("Reviewer is required.");
    }

    if (!comment || typeof comment !== 'string') {
        errors.push("Comment is required.");
    }

    if (stars === undefined || typeof stars !== 'number' || !Number.isInteger(stars) || stars < 1 || stars > 5) {
        errors.push("Stars rating is required and must be an integer between 1 and 5.");
    }

    if (errors.length > 0) {
        return res.status(422).json({ message: "Validation failed", errors });
    }

    next();
};

module.exports = validateReview;